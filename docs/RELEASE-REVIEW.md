# Release preparation review

## Local verification

- `npm run release:check` passed on Node 24.
- `npm pack --dry-run --json` was reviewed. The package includes the
  documented source, examples, challenges, documentation, license, changelog,
  and package manifest. The release scripts and tests are not included.
- The manifest declares no runtime dependencies and retains `private: true`.
- The runtime test suite covers all defined single-step opcodes and rejects
  all reserved opcodes. Existing tests cover jumps, wrapping, EOF, and fuel.

## Open gates

The full test suite still fails the CLI byte-input newline assertion. Correct
the shared CLI test and rerun the cross-platform matrix before release.
The v1.0.0 specification freeze, release version, and tag remain pending.
No independent difficulty ranking has been established.
