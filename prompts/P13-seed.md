# P13 — Database seed
Owner: Member B | Branch: `feat/p13-seed` | Needs merged first: P10 and P11

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p13-seed`.

Task: Seed everything listed in section 5 of the sir document, with separate essentials and demo commands.

Think step by step. Write your reasoning for each step before any code:
1. List the required counts as a checklist first.
2. How is a second run prevented from duplicating?
3. How are passwords supplied from environment variables, with refusal in production?
4. Do all reference solutions pass through the REAL engine? Are hidden cases truly edge and maximum size?
5. Create sample submissions with different verdicts.
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Seed tests pass on an empty database, twice
- 10+ problems with all references Accepted

Finally: write docs/ai-log/P13.md, open a PR, and give me 5 viva questions with answers about this change.
