# Feasibility results

The six byte oracles enumerate nine input pairs each. Enumeration and byte
wraparound checks passed locally.

A bounded straight line beam search found no solution for first, second,
sum, difference, equal or maximum. The search used only NOP, INC, DEC, EMIT,
READ and HALT, one data cell, up to 24 instructions and a beam of 600 states.
Run `node scripts/explore-v4-straight-line.cjs` to repeat the search.

This search is incomplete. It excludes other instructions, tapes and jumps
and prunes states. Failure to find a solution does not prove impossibility.
No v4 task has passed the dual runtime verifier. No Malbolge synthesis or
human sessions have been completed for v4.

## Remaining work

1. Find one Electa and one Malbolge program per candidate that pass every
   input pair unchanged. Revise or discard candidates if necessary.
2. Run the verifier and record source hashes and interpreter versions.
3. Freeze the selected tasks and protocol, then recruit consenting participants.
4. Conduct sessions and record outcomes, times, attempts and hints.
5. Analyze paired results and write the final report with limitations.

The v3 fixed output checks remain available as smoke tests. They do not
establish relative human difficulty.
