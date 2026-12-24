# P12 — Remaining emails and integrity monitoring
Owner: Member B | Branch: `feat/p12-email-integrity` | Needs merged first: P08

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p12-email-integrity`.

Task: Assigned, reminder and submission-received emails; record tab switch, blur, paste and fullscreen exit; show to teacher with a clear notice to students.

Think step by step. Write your reasoning for each step before any code:
1. How are reminders sent exactly once, even after a restart?
2. What is the minimum event data to store? Do not store pasted text.
3. Events are client-reported and can be faked: how should the UI word this?
4. Compare two possible designs for the riskiest part and say why you pick one.
5. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Each email type tested
- Student sees the monitoring notice before the test

Finally: write docs/ai-log/P12.md, open a PR, and give me 5 viva questions with answers about this change.
