# P14 — Security hardening and leak test
Owner: Member A | Branch: `feat/p14-security` | Needs merged first: P13

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p14-security`.

Task: Headers, CSRF, rate limits, dependency audit, hidden-leak test over every student endpoint, access-control matrix, ZAP baseline.

Think step by step. Write your reasoning for each step before any code:
1. Generate the route list from the code so no endpoint is missed.
2. Plant unique marker strings in hidden tests and search every response, page, bundle and error for them.
3. Build a route x role matrix and test each cell.
4. Run OWASP ZAP; for each finding say fix, or why it is a false positive.
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Leak test and matrix pass in CI
- docs/security-findings.md and ZAP report committed

Finally: write docs/ai-log/P14.md, open a PR, and give me 5 viva questions with answers about this change.
