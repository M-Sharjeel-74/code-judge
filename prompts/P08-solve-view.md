# P08 — Student solve view
Owner: Member A | Branch: `feat/p08-solve-view` | Needs merged first: P07

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p08-solve-view`.

Task: Split layout with Monaco, problem list and status, language selector with starter code, run with custom input, submit, live status, autosave, countdown, server auto-submit.

Think step by step. Write your reasoning for each step before any code:
1. Sketch the layout for a laptop screen and get approval.
2. Choose polling or WebSockets and justify it.
3. How does autosave avoid losing or overwriting work (switch language, reload, two tabs, offline)?
4. If the browser is closed at expiry, how does the server still submit drafts exactly once?
5. Serve Monaco from our own build, not a CDN.
6. Compare two possible designs for the riskiest part and say why you pick one.
7. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Reload restores code
- Expiry auto-submit test passes
- No hidden data in any network response

Finally: write docs/ai-log/P08.md, open a PR, and give me 5 viva questions with answers about this change.
