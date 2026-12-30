# v1.0.0 Release Acceptance Checklist

This checklist is a release gate, not a promise that the project is already stable. Keep unchecked items open until verified.

## Repository and build

- [ ] All work is committed to `main`; working tree is clean.
- [ ] `npm test` passes on Node.js 22, 24, and 26 LTS on Linux and Windows. macOS verification is optional and unverified.
- [x] Required Linux/Windows GitHub Actions matrix is green for release commit `f2a96aed84eff634026135124c09ccc14ebe2307`.
- [x] `npm pack --dry-run` contents have been reviewed locally.
- [x] No unreviewed dependencies, secrets, generated artifacts, or local files are included.
- [x] Package metadata, license, changelog, and version are consistent.
- [x] `private: true` remains enabled unless npm publication is explicitly approved.

## Electa

- [x] Language specification is versioned and frozen for the release candidate.
- [x] Lexer, parser, runtime, canonical formatter, CLI, and REPL pass conformance tests.
- [x] Golden fixtures cover every opcode, jumps, pointer wraparound, EOF, HALT, reserved opcodes, and fuel exhaustion.
- [x] Source, input, memory, and execution limits are documented and tested.
- [x] Beginner tutorial and every runnable example match actual CLI output.
- [x] Comparative difficulty claims are omitted from release claims; the study remains pending.

## Consoler

- [x] Threat model, API, integration guide, and privacy notes are current.
- [x] No feature blocks DevTools, freezes pages, collects sensitive user data, or makes absolute security claims.
- [x] Signals are explicitly untrusted and cannot drive authorization by themselves.
- [x] Server-side authorization and validation examples are tested.
- [x] External security review has been considered for the intended deployment context.

## Final release procedure

1. Freeze the language specification and API contracts.
2. Update `CHANGELOG.md` and `package.json` version.
3. Run the complete CI matrix and package dry-run.
4. Review the release diff and security notes.
5. The `v1.0.0` tag was created after required checks passed.
6. Release notes were published with known limitations.

Do not mark this checklist complete based only on a local test run.

## Verification scope

Local tests, release preflight, and package inspection cover the repository
baseline. CI must pass for the exact release commit. External security review
is deployment-dependent and has not been performed by this project.
