# Exploratory pilot status

The six behavioral candidates have byte oracles for nine inputs each.
The oracle enumeration and byte wraparound checks passed locally. No shared
Electa or Malbolge solution has yet been verified for these candidates.
The v3 fixed output evidence does not establish v4 feasibility.

## Technical validation

For each task prepare one unchanged .el and one unchanged .mal program.
Run `node scripts/verify-study-v4.js <solutions-dir> <malbolge-executable>`.
The verifier checks all nine inputs, exact output bytes and termination.
Record source hashes and interpreter versions. Revise or remove failures.
The restricted input alphabet and Electa decoder may limit solvability.

## Pilot

After technical validation, freeze the task set and tool policy. Recruit
consenting volunteers, balance language order and provide equal training.
Record pseudonymous participant ID, task, language, period, elapsed seconds,
attempts, hints, verification, timeout, interruption and withdrawal.
Keep consent records private. No volunteers or sessions are recorded yet.

## Analysis and report

Use the existing `scripts/summarize-pilot.js` for descriptive solve rates and
successful solve times. Review paired participant results and order effects
separately. Report missing and withdrawn observations. Keep pilot data
separate from any main study. Record keep, revise or drop decisions per task.

No human difficulty ranking can be inferred from the current technical checks.
