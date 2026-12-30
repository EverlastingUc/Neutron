# Pilot study preparation

Status: draft candidates only. Phase 1 is not fully closed. No human sessions
or independent reviews have occurred. V2 remains a smoke-test set.

## Scope

Compare manual programming of fixed byte outputs in Electa and Malbolge.
No input-dependent behavior is scored. Both languages receive the identical
brief and expected bytes. The six candidates in [tasks.json](tasks.json)
vary output patterns and boundary values. They may still share a simple
solution strategy, so the reviewer should assess redundancy before selection.
These are not yet a validated difficulty scale.

## Technical checks

Local Electa v1.0.0 execution verified all six candidate outputs and successful
halt with a 1,000,000 instruction fuel budget. The check used a generated
straight-line INC/DEC/EMIT program for each candidate. Generated programs are
not included in participant materials. This demonstrates Electa feasibility
only. Malbolge feasibility has not yet been verified for this set.

Before recruitment, a study lead must verify each candidate on a pinned
Malbolge interpreter using exact bytes and successful termination, retain
private evidence for both languages, and record versions and hashes.
Remove or revise any task that fails on either runtime. Do not distribute
reference solutions to participants or reviewers assessing task clarity.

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

1. Verify both runtimes for every candidate with private reference evidence.
2. Obtain independent review of clarity, feasibility, tool parity and overlap.
3. Resolve issues and freeze the reviewed manifest and protocol.
4. Recruit consenting volunteers only after preparation is approved.

Independent review and participant recruitment belong to later phases.
No comparative difficulty conclusion is supported by these technical checks.
