# P18 — README, reports and final audit
Owner: Member A and B | Branch: `docs/p18-docs` | Needs merged first: P17

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `docs/p18-docs`.

Task: README, Responsible AI and Security report, test case table, and a requirement-by-requirement audit of docs/PBL.docx.

Think step by step. Write your reasoning for each step before any code:
1. Make a table: every requirement, done/partial/missing, evidence file or test.
2. Use only real results. Leave a TODO where an experiment has not been run (fairness, two-tool comparison).
3. Follow the README on a fresh clone and fix what fails.
4. Prepare a demo script, including a contained malicious submission.
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- No unexplained missing requirement
- Reports are 3-5 pages and backed by evidence

Finally: write docs/ai-log/P18.md, open a PR, and give me 5 viva questions with answers about this change.
