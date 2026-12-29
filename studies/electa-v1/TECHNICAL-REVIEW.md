# Electa and Malbolge technical comparison

## Scope

This desk review compares the Electa v0.1 specification and reference runtime
with published descriptions of Malbolge. It is a design comparison. No
independent participant sessions, matched solve-time measurements or
statistical difficulty ranking are available.

## Evidence

- Masahiko Sakai, *Introduction to Esoteric Language Malbolge* describes the
  machine, its instruction replacement and programming techniques.
  https://www.trs.cm.is.nagoya-u.ac.jp/projects/Malbolge/papers/JVSE2010-Malbolge.pdf
- Daniel Temkin's interview with Malbolge creator Ben Olmstead gives the
  creator's account of the design and early programming attempts.
  https://esoteric.codes/blog/interview-with-ben-olmstead
- Electa's local specification and implementation define the baseline used here.
  See [language specification](../../docs/ELECTA-LANGUAGE-SPEC.md) and
  [runtime](../../src/runtime.js).

## Comparison

| Dimension | Electa v0.1 | Malbolge |
|---|---|---|
| Machine words | 8-bit tape cells, 6-bit decoder key | Ten-trit words |
| Memory | Two fixed 256-cell tapes; immutable source symbols | Shared code/data memory with 59,049 word addresses |
| Instruction decoding | XOR with evolving key; key depends on resulting state and next PC | Position-dependent translation of source characters |
| Code mutation | Source symbols remain immutable; control state changes decoding | Executed code is replaced in memory using a translation table |
| Control flow | Conditional relative jumps using control tape values | Jumps and data-pointer movement through memory |
| Arithmetic | Byte increment/decrement, XOR and rotation | Ternary rotation and digit-wise crazy operation |
| Execution limits | Reference runtime enforces configurable fuel | Study tools must impose and disclose their own execution limits |

Both designs require reasoning about changing execution state. Electa's
explicit byte operations can be simulated directly. Malbolge's shared
code/data memory and instruction replacement introduce a different set of
constraints. These observations do not establish which takes longer to
program. Tooling, prior experience and task choice may change the outcome.

## Findings and limitations

The claim that Electa is harder than Malbolge remains unverified. The published
Malbolge description and creator interview explain design intent and historical
experience. They do not provide matched measurements against Electa.

The [study protocol](README.md) supplies draft tasks and report tooling.
Independent reviewers must validate equivalent tasks and tools, recruit
participants, collect consent and record outcomes. No participants or
measured solve rates are represented in this review.
