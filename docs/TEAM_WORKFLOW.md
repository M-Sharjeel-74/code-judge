# Team workflow

Member A and Member B each use their OWN computer, GitHub account and Claude account.

## Once
Member A creates an empty GitHub repo, then in the unzipped kit folder (with PBL.docx copied to docs/):

    git init -b main
    git config user.name "Your Name"
    git config user.email "your-github-email"
    git add .
    git commit -m "chore: add project context and prompts"
    git remote add origin https://github.com/<user>/<repo>.git
    git push -u origin main

Then: Settings > Collaborators > invite Member B. Add a ruleset/branch protection for main:
require a pull request, 1 approval, block force pushes. After the first CI run, also require the CI check.
(Protection on private repos needs a paid plan or GitHub Student benefits; public repos have it free.)

Member B accepts the invite, clones, and sets their own user.name and user.email.
Both install Git, Docker, GitHub CLI (`gh auth login`) and Claude Code
(https://docs.claude.com/en/docs/claude-code/overview).

## Every task
    git switch main && git pull
    claude            # paste your prompt; it creates the branch, commits and opens the PR

1. Read the diff yourself and run it (`docker compose up --build`).
2. Partner reviews on GitHub, runs the branch (`gh pr checkout <n>`) and leaves real comments.
3. Author fixes and pushes. Partner approves.
4. Merge with "Create a merge commit" (keeps each person's commits), delete the branch.
5. Both: `git switch main && git pull`.

## Rules
- Never push to main, share accounts, or commit under your partner's name.
- Only one open database migration PR at a time, to avoid migration conflicts.
- Commit small pieces as you work, not one giant commit at the end.
- Check contributions any time: `git shortlog -sne main`
