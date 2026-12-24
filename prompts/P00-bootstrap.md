# P00 — Repository, Docker and CI skeleton
Owner: Member A | Branch: `feat/p00-bootstrap` | Needs merged first: the starter kit on main

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p00-bootstrap`.

Task: Create the monorepo from context.md section 4 with a minimal Express API (/health), React page, PostgreSQL, Redis, Mailpit, worker and runner placeholders, and CI.

Think step by step. Write your reasoning for each step before any code:
1. Which services must `docker compose up` start, and in what order (health checks, depends_on)?
2. How will hot reload work in development while production uses a multi-stage, non-root image?
3. Which settings go in .env.example, and which may have safe non-secret defaults?
4. What is the explicit migration command run from a container?
5. What must CI run on every push and PR (install, lint, test, coverage, dependency and image scan, build)?
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- `docker compose up` works on a fresh clone after copying .env.example
- /health responds
- CI is green on the PR
- README has start and test commands

Finally: write docs/ai-log/P00.md, open a PR, and give me 5 viva questions with answers about this change.
