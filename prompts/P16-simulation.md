# P16 — Load simulation
Owner: Member A | Branch: `feat/p16-simulation` | Needs merged first: P15

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p16-simulation`.

Task: One-command k6 or custom simulation with configurable users, mixed submissions, judge users and correctness checks, plus report.

Think step by step. Write your reasoning for each step before any code:
1. Define the expected verdict for every submission type.
2. How do you verify no lost or double-judged submission, stored AI results, emails in Mailpit and no leaked markers?
3. Collect queue wait and verdict time (median, p95), errors, container CPU and memory.
4. Run 10, 50, 100. If median at 50 is over 10 s, find the bottleneck with evidence before changing anything.
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Small run passes in CI
- docs/simulation-report.md has real numbers and analysis

Finally: write docs/ai-log/P16.md, open a PR, and give me 5 viva questions with answers about this change.
