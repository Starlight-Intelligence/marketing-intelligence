#!/usr/bin/env node
// Every distributed SKILL.md needs a name and a description saying when to use it, or no harness routes to it.
// Distributed means installable from this repo: skills/ (npx skills add, root plugin) and plugins/*/skills/.
// Other trees (eve-teams/ subagent overlays) follow their own runtime's format and are excluded on purpose.
// Run by the required `test` check in .github/workflows/ci.yml; kept as a file (not inline `node -e`)
// so no YAML or shell quoting sits between the regexes and Node, and so tests/ can exercise it.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Returns the frontmatter block of a SKILL.md, or "" when there is none. Accepts LF and CRLF.
export function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  return m ? m[1] : '';
}

export function hasNameAndDescription(text) {
  const fm = frontmatter(text);
  return /^name:[ \t]*\S/m.test(fm) && /^description:[ \t]*\S/m.test(fm);
}

export function findSkillFiles(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.git')) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...findSkillFiles(p));
    else if (e.name === 'SKILL.md') out.push(p);
  }
  return out;
}

// The installable skill roots under root that exist: skills/ and plugins/<name>/skills/.
export function distributedSkillRoots(root = '.') {
  const isDir = (p) => existsSync(p) && statSync(p).isDirectory();
  const roots = [join(root, 'skills')];
  const plugins = join(root, 'plugins');
  if (isDir(plugins)) {
    for (const e of readdirSync(plugins, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
      if (isDir(join(plugins, e.name))) roots.push(join(plugins, e.name, 'skills'));
    }
  }
  return roots.filter(isDir);
}
export function findDistributedSkillFiles(root = '.') {
  return distributedSkillRoots(root).flatMap((d) => findSkillFiles(d));
}
// Returns the distributed SKILL.md paths under root that lack a name or description.
export function checkSkills(root = '.') {
  return findDistributedSkillFiles(root).filter((p) => !hasNameAndDescription(readFileSync(p, 'utf8')));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = process.argv[2] || '.';
  const found = findDistributedSkillFiles(root).length;
  // Zero SKILL.md files means the tree is empty or the skills moved: fail instead of passing vacuously.
  if (found === 0) {
    console.error(`no SKILL.md files found under ${root}/skills or ${root}/plugins/*/skills`);
    process.exit(1);
  }
  const bad = checkSkills(root);
  if (bad.length) {
    console.error('SKILL.md missing name or description:\n' + bad.join('\n'));
    process.exit(1);
  }
  console.log(`skills ok (${found} checked)`);
}
