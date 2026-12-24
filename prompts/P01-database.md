# P01 — Database schema and migrations
Owner: Member B | Branch: `feat/p01-database` | Needs merged first: P00

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p01-database`.

Task: Design the Prisma schema and first migration for the whole system.

Think step by step. Write your reasoning for each step before any code:
1. List entities: users, sessions/tokens, settings, problems, tags, starter code, test cases, reference solutions, tests (exams), assignments, attempts, drafts, submissions, per-case results, AI assessments, overrides, emails, audit log, integrity events.
2. Give every relation, cardinality and delete behaviour. What must survive when a user or problem is deleted?
3. Which constraints stop duplicates (one in-progress submission per student per problem, unique access code)?
4. Which indexes do the queue monitor, history and standings need?
5. Show an ER diagram in Mermaid in docs/ and explain the trade-offs.
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Migration applies to an empty database
- Constraint tests pass
- ER diagram committed

Finally: write docs/ai-log/P01.md, open a PR, and give me 5 viva questions with answers about this change.
