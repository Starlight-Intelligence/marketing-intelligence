// Covers scripts/skills-catalog.mjs: skills/README.md is generated from SKILL.md frontmatter, and
// every distributed skill needs a trigger and a no-trigger eval case.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { build, missingEvals, collect, summary, START, END } from '../scripts/skills-catalog.mjs';

const script = fileURLToPath(new URL('../scripts/skills-catalog.mjs', import.meta.url));
const run = (root, ...args) => spawnSync(process.execPath, [script, ...args, root], { encoding: 'utf8' });

const skill = (name, version) =>
  `---\nname: ${name}\ndescription: "Does ${name} work. Use when someone says ${name}."\n${version ? `metadata:\n  version: ${version}\n` : ''}---\n\n# ${name}\n`;
const evalCase = (root, evalDir, name, kind) => {
  const d = join(root, evalDir, `${name}-${kind}`);
  mkdirSync(join(d, 'graders'), { recursive: true });
  writeFileSync(join(d, 'prompt.md'), `---\ntags: [${name}, ${kind}]\n---\n\nprompt\n`);
  const neg = kind === 'no-trigger' ? 'min: 0\nmax: 0\narm: both\n' : '';
  writeFileSync(join(d, 'graders', 'skill.md'), `---\ntype: tool_used\ntool: Skill\ninput_match: '"skill"\\s*:\\s*"(?:[\\w-]+:)?${name}"'\n${neg}---\n`);
};

function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'catalog-'));
  mkdirSync(join(root, '.claude-plugin'), { recursive: true });
  writeFileSync(join(root, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'root-team', version: '0.2.0' }));
  mkdirSync(join(root, 'skills', 'alpha'), { recursive: true });
  writeFileSync(join(root, 'skills', 'alpha', 'SKILL.md'), skill('alpha', '0.3.0'));
  const pdir = join(root, 'plugins', 'side');
  mkdirSync(join(pdir, '.claude-plugin'), { recursive: true });
  writeFileSync(join(pdir, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'side-plugin', version: '0.1.0' }));
  mkdirSync(join(pdir, 'skills', 'beta'), { recursive: true });
  writeFileSync(join(pdir, 'skills', 'beta', 'SKILL.md'), skill('beta'));
  evalCase(root, 'evals', 'alpha', 'trigger');
  evalCase(root, 'evals', 'alpha', 'no-trigger');
  evalCase(root, join('plugins', 'side', 'evals'), 'beta', 'trigger');
  evalCase(root, join('plugins', 'side', 'evals'), 'beta', 'no-trigger');
  writeFileSync(join(root, 'skills', 'README.md'), `# Skills\n\nIntro.\n\n${START}\n${END}\n\nOutro.\n`);
  return root;
}

test('quoted values unquote as a pair and the order ignores locale', () => {
  const root = fixture();
  try {
    writeFileSync(join(root, 'skills', 'alpha', 'SKILL.md'), "---\nname: alpha\ndescription: 'Don''t guess. Use when x.'\n---\n");
    assert.equal(collect(root).find((s) => s.name === 'alpha').summary, "Don't guess.");
    writeFileSync(join(root, 'skills', 'alpha', 'SKILL.md'), "---\nname: alpha\ndescription: Grow the founders'\n---\n");
    assert.equal(collect(root).find((s) => s.name === 'alpha').summary, "Grow the founders'");
    const r = spawnSync(process.execPath, [script, root], { encoding: 'utf8', env: { ...process.env, LC_ALL: 'cs_CZ.UTF-8' } });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(spawnSync(process.execPath, [script, '--check', root], { encoding: 'utf8' }).status, 0);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('a CRLF checkout of skills/README.md is not drift', () => {
  const root = fixture();
  try {
    run(root);
    const f = join(root, 'skills', 'README.md');
    writeFileSync(f, readFileSync(f, 'utf8').replace(/\n/g, '\r\n'));
    assert.equal(run(root, '--check').status, 0);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('summary keeps the first sentence and escapes table pipes', () => {
  assert.equal(summary('Plan a launch. Use when x.'), 'Plan a launch.');
  assert.equal(summary('A | B. More.'), 'A \\| B.');
});

test('the generated table lists each plugin with install lines, versions and summaries', () => {
  const root = fixture();
  try {
    const out = build(readFileSync(join(root, 'skills', 'README.md'), 'utf8'), root);
    assert.match(out, /^Intro\.$/m, 'hand-written prose above the markers is kept');
    assert.match(out, /^Outro\.$/m, 'hand-written prose below the markers is kept');
    assert.match(out, /\/plugin install root-team --marketplace Starlight-Intelligence\/marketing-intelligence/);
    assert.match(out, /\/plugin install side-plugin@marketing-intelligence/);
    assert.match(out, /\| \[`alpha`\]\(alpha\/SKILL\.md\) \| v0\.3\.0 \| Does alpha work\. \|/);
    assert.match(out, /\| \[`beta`\]\(\.\.\/plugins\/side\/skills\/beta\/SKILL\.md\) \| v0\.1\.0 \| Does beta work\. \|/, 'falls back to the plugin version');
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('--check fails on a planted drift and passes once regenerated', () => {
  const root = fixture();
  try {
    assert.equal(run(root, '--check').status, 1, 'empty markers are drift');
    assert.equal(run(root).status, 0);
    let r = run(root, '--check');
    assert.equal(r.status, 0, r.stderr);
    const f = join(root, 'skills', 'README.md');
    writeFileSync(f, readFileSync(f, 'utf8').replace('Does alpha work.', 'Hand-edited.'));
    r = run(root, '--check');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /out of date/);
    writeFileSync(join(root, 'skills', 'alpha', 'SKILL.md'), skill('alpha', '0.4.0'));
    assert.equal(run(root).status, 0);
    assert.equal(run(root, '--check').status, 0, 'a frontmatter change is picked up on regeneration');
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('--check fails when a skill lacks a trigger or a no-trigger case', () => {
  const root = fixture();
  try {
    run(root);
    rmSync(join(root, 'plugins', 'side', 'evals', 'beta-no-trigger'), { recursive: true });
    assert.deepEqual(missingEvals(root), ['beta']);
    run(root);
    const r = run(root, '--check');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /without both a trigger and a no-trigger eval case:\nbeta/);
    assert.match(readFileSync(join(root, 'skills', 'README.md'), 'utf8'), /\| \[`beta`\].*\| no evals \|/, 'an uncovered skill is not given a version');
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('a numbered behavioural case counts as a trigger case only if it checks the skill fired', () => {
  const root = fixture();
  try {
    rmSync(join(root, 'evals', 'alpha-trigger'), { recursive: true });
    const d = join(root, 'evals', 'alpha-1');
    mkdirSync(join(d, 'graders'), { recursive: true });
    writeFileSync(join(d, 'prompt.md'), 'prompt\n');
    writeFileSync(join(d, 'graders', 'result.md'), '---\ntype: llm\n---\nPASS if fine.\n');
    assert.deepEqual(missingEvals(root), ['alpha']);
    cpSync(join(root, 'evals', 'alpha-no-trigger', 'graders', 'skill.md'), join(d, 'graders', 'skill.md'));
    assert.deepEqual(missingEvals(root), ['alpha'], 'a not-fired grader (max: 0) is not a trigger check');
    writeFileSync(join(d, 'graders', 'skill.md'), `---\ntype: tool_used\ntool: Skill\ninput_match: '"skill"\\s*:\\s*"(?:[\\w-]+:)?alpha"'\n---\n`);
    assert.deepEqual(missingEvals(root), []);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('this repo: skills/README.md matches disk and every distributed skill has both eval cases', () => {
  assert.ok(collect('.').length > 0);
  assert.deepEqual(missingEvals('.'), []);
  const r = spawnSync(process.execPath, [script, '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});
