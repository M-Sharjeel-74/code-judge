# Rules for Claude Code

@context.md

## Work loop for every task (show your reasoning at each step)
1. UNDERSTAND: restate the task, list requirements it covers, ask about anything unclear.
2. INSPECT: read the existing code. Do not assume files or functions exist.
3. PLAN: files to change, API/schema changes, security risks, tests. STOP and wait for my approval.
4. IMPLEMENT: small steps, one logical commit each (Conventional Commits).
5. VERIFY: run lint and tests in Docker and show the real output. Never claim a pass you did not run.
6. SELF-REVIEW: re-read the diff for hidden-data leaks, missing role checks, missing validation, secrets.
7. LOG: write docs/ai-log/<prompt-id>.md using docs/ai-log/TEMPLATE.md. Record only what really happened.
8. PR: push the branch, open a PR with the template. Never merge it and never push to main.

## Always
- Never weaken or delete a test to make it pass. Never disable a sandbox limit to fix a bug.
- Ask before adding a dependency; check it exists and use a current stable version.
- Commit under the git user already configured on this machine. Never change the author.
- Explain non-obvious code in simple words; I must be able to defend it in a viva.
