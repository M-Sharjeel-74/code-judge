# P11 — AI test case assistant
Owner: Member B | Branch: `feat/p11-ai-testgen` | Needs merged first: P10

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p11-ai-testgen`.

Task: AI proposes extra inputs; reference solution produces outputs; teacher reviews and approves each as public or hidden.

Think step by step. Write your reasoning for each step before any code:
1. Which edge categories should the prompt request for this problem's constraints?
2. How are invalid inputs (breaking the input format or constraints) detected?
3. Confirm no code path lets an AI-written expected output be saved.
4. What if the reference solution fails or times out on a proposed input?
5. Compare two possible designs for the riskiest part and say why you pick one.
6. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Mocked tests pass
- Nothing is saved without teacher approval

Finally: write docs/ai-log/P11.md, open a PR, and give me 5 viva questions with answers about this change.
