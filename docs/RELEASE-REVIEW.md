# Release preparation review

## Local verification

- Node 24: 81 tests passed.
- `npm run release:check` passed.
- `npm pack --dry-run` was reviewed. The manifest retains `private: true` and declares no runtime dependencies.

## Release scope

The required CI platforms are Linux and Windows on Node 22, 24 and 26. macOS hosted jobs were repeatedly queued and cancelled before execution. macOS compatibility remains unverified and is outside the required v1.0.0 gate.

The specification and package version are prepared. CI passed for release commit `f2a96aed84eff634026135124c09ccc14ebe2307`. The `v1.0.0` release was published. No independent difficulty ranking has been established.
