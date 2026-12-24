# P02 — Authentication, roles and email base
Owner: Member B | Branch: `feat/p02-auth` | Needs merged first: P01

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p02-auth`.

Task: Registration, invite, login (separate admin page), email verification, password reset, sessions, rate limiting/lockout, role middleware, and a background email outbox with Mailpit.

Think step by step. Write your reasoning for each step before any code:
1. Threat-model each flow: account enumeration, token theft, brute force, session fixation, CSRF.
2. Choose password hashing and explain why. Tokens must be hashed, expiring and single-use.
3. Design one permission layer for role AND ownership checks.
4. How do emails retry without blocking the request, and how is failure logged?
5. What happens to sessions when an account is deactivated or a password reset?
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- API tests cover success, failure and wrong role
- Lockout test passes
- Email tests use a fake transport
- Login UI works

Finally: write docs/ai-log/P02.md, open a PR, and give me 5 viva questions with answers about this change.
