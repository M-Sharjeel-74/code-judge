# P03 — Admin panel
Owner: Member B | Branch: `feat/p03-admin` | Needs merged first: P02

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p03-admin`.

Task: Teacher/student management, CSV import, platform settings, audit log viewer and admin UI.

Think step by step. Write your reasoning for each step before any code:
1. Which actions must write an audit entry?
2. How is a bad CSV handled: validation per row, duplicates, size limit, formula injection?
3. What is the difference between deactivate and delete when the user has submissions?
4. Which settings are enforced elsewhere, and how do other modules read them?
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- CSV import reports row errors
- Non-admins get 403 on every admin endpoint
- Settings and audit screens work

Finally: write docs/ai-log/P03.md, open a PR, and give me 5 viva questions with answers about this change.
