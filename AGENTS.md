# AGENTS.md

Instructions for any agent working in this repository.

## What this repo is

A public pack of marketing playbook skills under `skills/<name>/`, installed with `npx skills add Starlight-Intelligence/marketing-intelligence`. Each skill under `skills/` is one `SKILL.md` plus `evals/evals.json`; plugin skills under `plugins/<name>/skills/` are a `SKILL.md` with eval cases in that plugin's `evals/`. Runnable cases for `claude plugin eval` live under the owning plugin's `evals/<skill>-<case>/` (`prompt.md` plus `graders/*.md`): the repo root `evals/` for `skills/`, and `plugins/<name>/evals/` for that plugin's skills, because a plugin's skills only load when it is the eval target. Every skill has a `<skill>-no-trigger` case and a trigger case: `<skill>-trigger`, or a numbered `<skill>-<n>` case whose graders check that the skill fired. `node scripts/skills-catalog.mjs --check` enforces this in CI.

## Rules for changes

- One skill per folder; the folder name is the install name. Name skills after the words people search for.
- `skills/README.md` is generated from `SKILL.md` frontmatter by `node scripts/skills-catalog.mjs`; do not edit the table by hand. A skill shows a version only when it has its eval cases.
- Platform facts (availability, prices, policies, audience sizes) are never hard-coded as current. The skill tells the agent to fetch the official source and record the read date.
- Skills stage work for humans. No skill may instruct an agent to send, post, schedule, spend, set prices or handle payment details.
- No private brand material, customer data, credentials or internal estate paths in this repo; it is public.
- Prose: plain, specific, sentence case. No invented numbers, testimonials or scarcity.

## Workflow

Branch as `agent/<harness>/<scope>`, open a draft PR, and get review from a different model or person than the author before merge.
