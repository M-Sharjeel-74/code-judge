# P09 — Scoring, review and results
Owner: Member A | Branch: `feat/p09-results` | Needs merged first: P08

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p09-results`.

Task: Score calculation, release, override and feedback, rejudge, drafts view, CSV export, leaderboard, analytics, student history.

Think step by step. Write your reasoning for each step before any code:
1. Write scoring as pure functions with a table of examples before coding, including AI unavailable.
2. How does rejudge treat overrides and already released results?
3. Which endpoints must hide data until release?
4. How is CSV export protected from formula injection?
5. Audit every override, rejudge and release.
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Scoring unit tests match the table
- Unreleased results are invisible to students
- Results-released email is sent

Finally: write docs/ai-log/P09.md, open a PR, and give me 5 viva questions with answers about this change.
