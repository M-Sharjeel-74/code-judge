# Prompts
Run one prompt per Claude Code session (use /clear between them). The owner runs it on their own machine.
If you change a prompt or send follow-ups, commit that too.
P04 can run alongside P01-P03, so both members can work at once.

| ID | Task | Owner | Needs |
|---|---|---|---|
| P00 | Repository, Docker and CI skeleton | A | the starter kit on main |
| P01 | Database schema and migrations | B | P00 |
| P02 | Authentication, roles and email base | B | P01 |
| P03 | Admin panel | B | P02 |
| P04 | Sandboxed execution runner | A | P00 |
| P05 | Queue, judge worker and monitoring | A | P04 and P02 |
| P06 | Problems, test cases and question bank | B | P05 |
| P07 | Tests (timed problem sets) | B | P06 |
| P08 | Student solve view | A | P07 |
| P09 | Scoring, review and results | A | P08 |
| P10 | AI judge | A | P09 |
| P11 | AI test case assistant | B | P10 |
| P12 | Remaining emails and integrity monitoring | B | P08 |
| P13 | Database seed | B | P10 and P11 |
| P14 | Security hardening and leak test | A | P13 |
| P15 | End-to-end tests | B | P14 |
| P16 | Load simulation | A | P15 |
| P17 | Finalise CI/CD | A | P16 |
| P18 | README, reports and final audit | A and B | P17 |

## Follow-up prompts
**Fix a bug:** "Bug: <what I did, expected, got, logs>. Think step by step: reproduce it with a failing test, list 3 possible causes, prove which one is real, then make the smallest fix. Do not weaken tests."

**Review partner's PR:** "Review PR #<n> against context.md. Reason step by step through correctness, role checks, hidden-data leaks, sandbox safety and tests. List problems with file and line. Do not edit code."

**Explain:** "Explain <file> to me step by step in simple words, then quiz me."

**Merge conflict:** "Update my branch from main. Explain what each side of every conflict intended, propose a resolution, wait for approval, then run all tests."
