# Pilot study preparation

Status: technical feasibility verified for all six draft candidates. Independent
review and human sessions remain pending. V2 remains a smoke-test set.

## Scope

Compare manual programming of fixed byte outputs in Electa and Malbolge.
No input-dependent behavior is scored. Both languages receive the identical
brief and expected bytes. The six candidates in [tasks.json](tasks.json)
vary output patterns and boundary values. They may still share a simple
solution strategy, so the reviewer should assess redundancy before selection.
These are not yet a validated difficulty scale.

## Technical checks

All six candidates passed exact-byte checks in Electa v1.0.0 and the Ben
Olmstead C Malbolge interpreter. Electa used a 1,000,000 instruction fuel
budget and Malbolge a 5-second timeout. See [technical evidence](TECHNICAL-VALIDATION.json)
for manifest and source hashes. Solutions were generated for feasibility
only and are not included in participant materials. This is not an independent
review or a measurement of human difficulty.

The verification command is `node scripts/verify-study-v3.js <private-solutions-dir> <malbolge-executable>`.
It expects trusted matching .el and .mal files named by task ID. The generated
reference programs were used in a temporary validation environment and are
not published. Recreate them privately before reproducing the check. Pin the
interpreter and retain private evidence before sessions. Do not distribute
solutions to participants or reviewers assessing task clarity.

## Matched conditions

- Freeze the interpreter versions, documentation, byte checker and task manifest
  hash before sessions. Provide equivalent documentation and practice time.
- Use the same editor and byte-output checker for both languages.
- Proposed limit is 900 seconds per task. Record hints and permit the same
  hint policy in both languages. Disable automated code generators and AI
  assistants for a manual-programming comparison. Record allowed tools.
- Check output byte-for-byte and require successful termination. Record timeouts,
  technical failures and withdrawals separately. Record prior experience.
- Balance language order across participants and randomize task order within
  each language. Use separate practice examples and a break between sessions.

## Scoring

A task is solved only if the submitted program halts and emits exactly the
specified bytes within the time limit. Record elapsed seconds from task
disclosure to first verified success, distinct submissions, hints, and outcome.
Report solve rates with denominators and solve times for successful tasks
alongside timeout counts. Do not treat timeouts as successful 900-second solves.
Report paired participant results and order effects descriptively in this
small pilot. Keep pilot data separate from any main study.

## Record template

| Participant ID | Task ID | Language | Period | Outcome | Seconds | Submissions | Hints | Exact bytes and halt | Tool version | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Use pseudonyms. Keep consent and contact records separately in private storage.
Use the consent procedure in [the v1 template](../electa-v1/CONSENT.md)
after filling in actual study contact, retention and withdrawal details.

## Exit criteria

1. Technical feasibility checks for both runtimes are complete for the current manifest.
2. Independent review of clarity, feasibility, tool parity and overlap is the next phase.
3. Resolve review issues and freeze the reviewed manifest and protocol before recruitment.
4. Recruit consenting volunteers only after preparation is approved.

Independent review and participant recruitment belong to later phases.
No comparative difficulty conclusion is supported by these technical checks.
