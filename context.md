# context.md — Online Code Judge Platform (PBL)

Course: AI-Driven Software Development. Team: exactly two students.
This file is the source of truth for every AI prompt. The original sir's document is `docs/PBL.docx`;
if this file and that document disagree, the document wins and this file must be fixed.

## 1. Product
Teachers publish coding problems, students solve them in the browser, a self-hosted engine runs the code
against public and hidden tests, and an AI judge reviews the code. The teacher always has the final say.

## 2. Roles (enforced on the SERVER)
- **Admin**: separate login page. CRUD/deactivate teachers and students, CSV bulk import, platform settings
  (languages, max time/memory, AI on/off, email), judging monitor (queued/running/failed, workers, runner health),
  view all problems/tests/submissions, audit log (logins, account changes, result releases, overrides, rejudges).
- **Teacher**: problems (create/edit/publish/archive), tests (problems, open/close time, duration, languages,
  submission limits, scoring mode, access code + optional password, assign or join by code), view all code,
  results, AI assessment and student drafts, rejudge, override, feedback, release results, CSV export.
- **Student**: register or email invite, join tests, solve, run, submit, see own history and released results.

## 3. Stack (decided)
| Part | Choice |
|---|---|
| Frontend | React + Vite, React Router, TanStack Query, Tailwind, Monaco editor |
| Backend | Node.js (current LTS) + Express, JavaScript ES modules, Zod validation |
| Database | PostgreSQL (NOT MongoDB) with Prisma and migrations |
| Queue | Redis + BullMQ. PostgreSQL stays the source of truth |
| Execution | Own sandboxed runner (option A), one fresh Docker container per execution |
| Email | Nodemailer + Mailpit |
| Tests | Vitest, Supertest, Playwright, k6 |
| DevOps | Docker Compose, multi-stage non-root Dockerfiles, GitHub Actions, GHCR |

## 4. Architecture
```
apps/web        React SPA (built and served by the api image in production)
apps/api        Express REST API
apps/worker     judge, AI, email and scheduled jobs
apps/runner     small internal service; ONLY component with the Docker socket
packages/shared Zod schemas, verdicts, scoring, output comparison
runner-images/  python, cpp, javascript (add java/c if time allows)
prisma/         schema, migrations, seed
tests/          e2e, security, simulation
prompts/        stored prompts      docs/  AI log, reports, test cases
```
Flow: api saves submission (QUEUED) → Redis → judge worker → runner (receives code, stdin inputs, limits;
NEVER expected outputs) → worker compares → stores verdict → AI job → final score → email.

## 5. Non-negotiable security rules
1. Hidden inputs/expected outputs never reach a student: API, source, JS bundle, errors, logs, sandbox.
2. Student-facing responses use allow-list serializers, never raw database objects.
3. Sandbox: fresh container, no network, non-root, read-only root FS, small tmpfs workspace, CPU/memory/PID
   limits, all capabilities dropped, no-new-privileges, output cap, wall + CPU + compile timeouts, always removed.
4. API and worker have no Docker socket. The runner is on an internal network, authenticated, and accepts
   only fixed fields (never an image name, command or mount from the caller). Document the socket risk.
5. Never send hidden test data, student names or emails to an AI provider. Student code is untrusted data.
6. No secrets or default passwords in the repo. Every setting is listed in `.env.example`.
7. Protect against SQL injection, XSS, CSRF, IDOR, broken access control. Secure httpOnly session cookies.

## 6. Domain rules
- Verdicts: AC, WA, CE, RE, TLE, MLE, OLE, IE. IE is the platform's fault: retry, never blame the student.
- Comparison modes: exact, ignore trailing whitespace (default), token, float tolerance.
- Problem fields: title, Markdown statement, input/output format, constraints, difficulty, tags, time limit,
  memory limit, marks, starter code per language, marking notes, draft/published/archived.
- Each problem: ≥2 public and ≥8 hidden tests (with edge and max-size). Each test has a weight; teacher chooses
  whether public ones count. Bulk upload by zip/JSON/CSV. Question bank is reusable.
- Publishing requires the reference solution to pass every test within limits.
- Judge setting per problem: stop at first failure or run all.
- Scoring: partial or all-or-nothing; best or last submission; optional penalty; engine/AI weights
  (e.g. 80/20; 100/0 turns AI off). Strong disagreement → flag for review.
- Results, scores and AI feedback are visible to students only after release. Leaderboard is switchable.
- Limits: runs per minute, submissions per problem, one in-progress submission per student per problem.
- Timer uses the server clock. Autosave per problem+language. The SERVER auto-submits saved work at expiry.
- AI judge JSON: assessment (likely_correct|partially_correct|likely_incorrect), score, reasoning, issues[],
  time_complexity, space_complexity, quality_notes, confidence. It checks hard-coding, ignored constraints,
  inefficiency and cheating. Store model, prompt version, raw response. Retry, then "unavailable":
  score from tests only and flag for manual review.
- AI test assistant proposes INPUTS only; expected outputs come from the reference solution; teacher approves.
- Emails: invite/welcome, verification, reset, assigned/reminder, submission received, results released.
  Background, retried, logged, never blocking.

## 7. Quality targets
- 50 concurrent students; median submit→verdict under 10 s. Load slows judging, never crashes the site.
- ≥70% backend line coverage in CI. All tests run in CI and inside containers. AI is mocked in tests.
- `docker compose up` starts everything; only Docker is needed to run it. Migrations are an explicit
  documented step. Seed is idempotent, essentials separate from demo data.
- `/health` reports database, queue and runner. Structured logs. Friendly errors.

## 8. Known risks (measure early)
- One container per test case adds start-up time and may miss the 10 s target. Measure in P04; tune
  concurrency before considering anything that weakens "fresh container per execution".
- Docker socket access is powerful; the runner must stay tiny and well tested.
- Docker behaves differently on Windows/WSL2, Mac and Linux (cgroups). Both members run the sandbox tests.
