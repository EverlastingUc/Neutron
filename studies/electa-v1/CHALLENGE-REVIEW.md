# Draft challenge review

## Result

All draft byte oracles match their language-neutral task definitions. Electa
v1.0.0 successfully executed generated literal and pair programs with exact
outputs 41 and 4142 respectively. These were generated for verification and
are not participant measurements.

| Task | Electa review | Malbolge review |
| --- | --- | --- |
| literal | Runtime verified | Program verification pending |
| pair | Runtime verified | Program verification pending |
| echo | Unrestricted byte input is infeasible under current decoder | Program verification pending |
| increment | Unrestricted byte input is infeasible under current decoder | Program verification pending |
| zero-test | Draft inputs 00 and a5 are incompatible | Program verification pending |

## Why the input tasks fail

Before the first READ, execution is independent of input. READ writes the byte
to the current cell and advances the program counter by one. The next decoder
key is the same base value plus that byte modulo 64. A following source symbol
must XOR with the key to produce an opcode from 0 through 15.

For inputs 00 and a5 the keys differ by 37 modulo 64. No two keys that far
apart can share a source symbol that decodes to a defined opcode for both.
The zero-test requires different outputs for these inputs, so it cannot finish
before the first READ. For arbitrary byte input, all 64 key residues occur,
and every possible next symbol is reserved for some input. This also prevents
general echo and increment. The finite echo/increment case sets alone have not
been proved impossible by this argument.

Run `node scripts/study-feasibility.js` and
`node --test test/study-feasibility.test.js` to check the oracle and decoder
constraints. The tests do not establish Malbolge conformance or task fairness.

## Next decision

Keep the released Electa semantics unchanged. Replace the input-dependent
draft tasks with tasks both languages can actually implement, then validate
each solution against both reference interpreters. Alternatively, design a
new versioned Electa specification with input-safe decoding and repeat the
compatibility review. Do not score or preregister this draft yet.

The [original Malbolge interpreter](https://lscheffer.com/malbolge_interp.html)
is a candidate reference. Its input EOF convention must be checked when
validating the tasks. Independent reviewers must assess tool and task parity.
