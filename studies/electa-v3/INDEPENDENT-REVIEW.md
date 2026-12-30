# Phase 2 review packet

## Status

Independent review is pending. This document is a preparatory technical review
by the project assistant. It does not constitute independent approval.

## Evidence

- [Candidate manifest](tasks.json)
- [Dual-runtime verification](TECHNICAL-VALIDATION.json)
- [Protocol](PREPARATION.md)
- All six tasks have verified fixed-byte solutions in both languages.
- All six have no input and require only output and termination.
- Output edit distance is 4 to 9 bytes across the 15 pairs. This measures
  similarity of outputs, not difficulty or independence of solutions.
- A straight-line strategy suffices for all six Electa tasks. The Malbolge
  feasibility checks used a generator. Neither establishes manual solve time.

## Preliminary task decisions

| Task | Clarity | Feasibility | Concern | Recommendation |
| --- | --- | --- | --- | --- |
| ascending | Clear byte sequence | Both pass | Simple progression | Revise for scoring |
| alternating | Clear byte sequence | Both pass | Repetition overlaps runs | Revise for scoring |
| mirror | Clear byte sequence | Both pass | Same output-only operation | Revise for scoring |
| boundary | Clarify raw bytes, not text | Both pass | Nonprintable bytes need a hex checker | Revise for scoring |
| symmetric | Clarify hex values | Both pass | Symmetry may not affect strategy | Revise for scoring |
| runs | Clear byte sequence | Both pass | Repetition overlaps alternating | Revise for scoring |

Retain these as feasibility or practice candidates. Do not claim a validated
difficulty scale. An independent reviewer should determine whether any are
suitable for scoring or whether a new set is necessary. Input-dependent tasks
are outside this version's scope because of the Electa decoder limitation.

## Tool parity checklist

- Provide equivalent documentation, training duration, editor and hex checker.
- Permit the same categories of tools in both languages.
- Disable generators and AI assistants during a manual programming study.
- Use generated reference programs only for technical verification.
- Disclose runtime versions, resource limits and allowed hints.
- Keep reference programs away from participants.
- Assess whether task order teaches a reusable solution strategy.

## Independent reviewer instructions

Ask a reviewer who did not design the languages or tasks and has not seen
reference programs to assess clarity, overlap, expected burden and parity.
Give the reviewer the manifest, protocol and technical pass summary.
Record conflicts and disagreements. Prefer a second reviewer when available.
A reviewer may reject the entire set. Do not mark approval until actual
review decisions are recorded. Keep identities and contact details private.

## Reviewer worksheet

Copy this into a private review record for each task.

| Field | Entry |
| --- | --- |
| Reviewer pseudonym | |
| Review date | |
| Independence and conflicts | |
| Manifest SHA-256 | |
| Task ID | |
| Clarity concerns | |
| Feasibility concerns | |
| Tool parity concerns | |
| Overlap and carryover | |
| Decision | Keep / revise / drop |
| Reason | |

## Exit criteria

1. Obtain independent review records for every candidate.
2. Resolve concerns and record reasons for each decision.
3. Revalidate changed tasks on both runtimes and update hashes.
4. Freeze the approved manifest, protocol, tools and review decision log.
5. Only then begin recruitment.
