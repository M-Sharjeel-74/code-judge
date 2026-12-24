# P10 — AI judge
Owner: Member A | Branch: `feat/p10-ai-judge` | Needs merged first: P09

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p10-ai-judge`.

Task: Background AI judge with provider adapter (real and mock), versioned prompt in prompts/product/, JSON validation, retries, flags and teacher review UI.

Think step by step. Write your reasoning for each step before any code:
1. List exactly which fields go to the provider and prove hidden data and identity are excluded. Remember code itself may contain a name in comments.
2. Write the judge prompt using CLEAR, a role, few-shot examples, and delimiters that mark code as untrusted data.
3. Attack your own prompt: injection in comments, strings, fake delimiters, fake JSON. Which server-side checks still protect the score?
4. Define 'strong disagreement' numerically.
5. What happens on timeout, rate limit, bad JSON, AI turned off?
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- All AI cases from section 6 of the sir document pass with a mock
- Engine verdict appears even if AI is down
- Prompt v1 and sample results recorded

Finally: write docs/ai-log/P10.md, open a PR, and give me 5 viva questions with answers about this change.
