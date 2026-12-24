# P04 — Sandboxed execution runner
Owner: Member A | Branch: `feat/p04-runner` | Needs merged first: P00

Copy everything below into Claude Code (start in plan mode).

---
Context: read CLAUDE.md, context.md and docs/PBL.docx. Pull the latest main and create branch `feat/p04-runner`.

Task: Build apps/runner and prebuilt language images (Python, C++, JavaScript). Input: language, source, stdin list, limits. Output: stdout, stderr, exit code, time, memory and limit flags per case.

Think step by step. Write your reasoning for each step before any code:
1. List every attack: infinite loop, sleep, fork bomb, memory bomb, huge output, disk fill, network, reading env/host files, finding test files, staying alive after kill. Name the control for each.
2. With a read-only root and no host bind mounts, how does source reach the container and how is the compiled binary reused across fresh containers safely?
3. How do you measure CPU time and peak memory so student code cannot fake the numbers?
4. How do you tell TLE, MLE, OLE, RE, CE and IE apart reliably?
5. How are leftover containers and volumes cleaned if the runner crashes?
6. How is the socket risk reduced (fixed options, internal network, auth)? Is gVisor or rootless practical here?
7. Benchmark container start-up per language and report it.
8. Compare two possible designs for the riskiest part and say why you pick one.
9. Give the implementation plan, files and tests. Then STOP and wait for my approval.

After approval, follow the work loop in CLAUDE.md.

Done when:
- Every verdict tested in every language
- All malicious tests are contained and the runner survives
- docs/sandbox.md has limits, threat model and benchmark

Finally: write docs/ai-log/P04.md, open a PR, and give me 5 viva questions with answers about this change.
