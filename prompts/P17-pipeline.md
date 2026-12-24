# P17 — Finalise CI/CD
Owner: Member A | Branch: `feat/p17-pipeline` | Needs merged first: P16

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p17-pipeline`.

Task: Complete GitHub Actions: scans, coverage gate, E2E, small simulation, AI PR review, publish image from main only.

Think step by step. Write your reasoning for each step before any code:
1. Which jobs can run in parallel and what gates publishing?
2. What permissions does each job really need?
3. The AI review reads untrusted diffs: give it no write access beyond PR comments, and never fail the build if the AI is down.
4. Pin action versions.
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Successful run on main
- Image in GHCR
- AI review comment visible on a PR

Finally: write docs/ai-log/P17.md, open a PR, and give me 5 viva questions with answers about this change.
