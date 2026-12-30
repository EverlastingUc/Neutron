# Electa comparison v2 candidate challenges

The [v1 review](../electa-v1/CHALLENGE-REVIEW.md) found that the current Electa
decoder cannot support the proposed general byte-input tasks. This draft uses
output-only tasks and leaves released Electa semantics unchanged.

## Verification

All five candidate tasks were executed in the Electa v1.0.0 reference runtime
and Ben Olmstead's original public-domain Malbolge C interpreter. The generated
programs halted with exactly the requested bytes. See [verification.json](verification.json)
for the manifest and solution hashes.

The Malbolge solutions were generated with
[malbolge-toolkit](https://github.com/wallstop/malbolge-toolkit/tree/84c921911ee5c1f46e1a0b14bfffe4aae83d9e59)
at seed 42, then checked with the
[original C interpreter](https://github.com/esovm/malbolge-1/blob/aa02b915886daeac63fc10eda0d9069da4543eef/malbolge.c).
The toolkit is an MIT-licensed validation aid. Generated solutions are not
included in the repository. Hashes identify the tested files, but do not
replace independent reproduction.

To verify trusted local solutions, compile the pinned C interpreter and run
`node scripts/verify-study-v2.js <solutions-dir> <malbolge-executable>`.
The directory must contain `<task-id>.el` and `<task-id>.mal`. Run only trusted
programs in an isolated environment. The verifier applies a process timeout
to the C interpreter. It prints hashes and exact output results.

## Study status

The [technical difficulty review](DIFFICULTY-REVIEW.md) recommends retaining v2
as smoke tests and developing a more varied scored set. These are short, similar output-only tasks.
They cannot measure input handling or general language difficulty. Independent
review and a pilot must assess difficulty, diversity, tool parity and timing.
Replace or expand the set if needed, then preregister a new manifest hash.
Do not treat generated solutions as participant results or publish solutions
to participants. Disable generators equally for both languages during timed
sessions, or explicitly study tool-assisted work in a separate protocol.

Use the [study plan](../electa-v1/STUDY-PLAN.md) and
[consent template](../electa-v1/CONSENT.md) as planning drafts. Update the task
description and analysis plan before recruitment. To hash the v2 manifest use
`node scripts/study-report.js --manifest studies/electa-v2/tasks.json --hash`.
For records use the same `--manifest` option followed by the records path.

No independent participant data or difficulty ranking has been established.
