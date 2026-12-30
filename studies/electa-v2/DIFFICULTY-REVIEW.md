# Difficulty matching review

## Decision

Technical review completed. Do not select v2 as the scored difficulty study.
The five tasks are suitable as interpreter smoke tests. An independent human
review and pilot are still pending. This review is not independent.

## Task assessment

| Task | Output bytes | Length | Observation |
| --- | --- | ---: | --- |
| literal | 41 | 1 | Single fixed output |
| pair | 4142 | 2 | Extends literal with one byte |
| triple | 414243 | 3 | Extends pair with one byte |
| repeat | 4141 | 2 | Repeats the literal |
| reverse | 4241 | 2 | Reorders the pair |

All five have no input or required control flow. Every pair of outputs is
within two byte edits. Six of the ten pairs differ by only one edit.
This describes output similarity, not programming difficulty. The same
technique may solve several tasks, creating learning and carryover effects.
The generated reference programs establish feasibility only.

Run `node scripts/review-study-v2.js` to reproduce the structural counts.

## Tool parity

Before a pilot, provide both languages with equivalent documentation, a
working interpreter, equal practice time and a common byte-output checker.
Choose whether debugging and generation tools are allowed and apply the same
rule to both languages. The current Malbolge generator was used for technical
validation only. Its use during a manual-programming study would change the
question being measured. Record tool versions and permitted resources.

## Pilot recommendations

Retain v2 as a smoke-test set. Develop a separate scored set with more varied
output patterns and explicit, comparable constraints. Verify every task on
both runtimes. Avoid input-dependent tasks with Electa v1.0.0 until the
[decoder limitation](../electa-v1/CHALLENGE-REVIEW.md) is addressed. If the
scope remains output-only, label the study accordingly.

Ask independent reviewers to assess clarity, novelty, feasibility, tool parity
and likely learning effects without seeing generated solutions. Record their
decisions and disagreements. Pilot with separate consenting participants.
Collect solve rates, times, hints and attempts by task and language. Review
floor and ceiling effects and revise the task set before preregistration.
No measured relative difficulty or final task selection is available yet.

## Reviewer worksheet

For each task, record the task ID, clarity concerns, feasibility concerns,
tool differences, expected overlap and a keep/revise/drop recommendation.
Record reviewer independence and conflicts, the manifest hash and review date.
Store reviewer contact information outside the public repository.
