# P05 — Queue, judge worker and monitoring
Owner: Member A | Branch: `feat/p05-queue` | Needs merged first: P04 and P02

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p05-queue`.

Task: Submission and run APIs, BullMQ judge worker, output comparison, verdicts, retries, stuck-job recovery, admin monitor, full /health.

Think step by step. Write your reasoning for each step before any code:
1. Draw the submission state machine.
2. If Redis, the worker or the whole stack restarts, how is no submission lost and none judged twice?
3. Write the four comparison modes as pure functions and list edge cases first.
4. How is one in-progress submission per student enforced under simultaneous requests?
5. What exactly may a student see for a failed hidden case? Define an allow-list serializer.
6. How does load slow judging without affecting the website (concurrency, backpressure)?
7. Compare two possible designs for the riskiest part and say why you pick one.
8. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Unit tests for comparison and verdict mapping
- Restart-recovery test passes
- Monitor shows queued, running, failed and workers

Finally: write docs/ai-log/P05.md, open a PR, and give me 5 viva questions with answers about this change.
