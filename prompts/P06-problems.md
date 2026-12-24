# P06 — Problems, test cases and question bank
Owner: Member B | Branch: `feat/p06-problems` | Needs merged first: P05

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p06-problems`.

Task: Problem CRUD and Markdown, public/hidden cases, bulk upload, reference validation before publish, teacher UI.

Think step by step. Write your reasoning for each step before any code:
1. Define validation for every field against admin maximum limits.
2. How is Markdown rendered without XSS?
3. How is zip upload protected from zip slip and zip bombs?
4. What invalidates a previous reference validation (edit of tests, limits or solution)?
5. Prove students cannot fetch hidden cases by any endpoint or ID guessing.
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Publish is blocked until the reference passes all cases
- At least 2 public and 8 hidden enforced
- Leak and XSS tests pass

Finally: write docs/ai-log/P06.md, open a PR, and give me 5 viva questions with answers about this change.
