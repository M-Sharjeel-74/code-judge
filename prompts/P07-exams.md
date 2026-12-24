# P07 — Tests (timed problem sets)
Owner: Member B | Branch: `feat/p07-exams` | Needs merged first: P06

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p07-exams`.

Task: Create tests with window, duration, languages, limits, scoring mode, access code, password, assignment; student dashboard and join flow.

Think step by step. Write your reasoning for each step before any code:
1. Define test status and each student's remaining time from server time, including joining late.
2. Which edits are forbidden after a test starts?
3. How is access-code guessing limited?
4. When may a student first see problem content?
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Unit tests for timer and status
- Unassigned or early access is rejected
- Teacher and student screens work

Finally: write docs/ai-log/P07.md, open a PR, and give me 5 viva questions with answers about this change.
