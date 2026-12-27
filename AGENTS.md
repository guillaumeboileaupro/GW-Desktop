# GW-Desktop - Development guide

## Scope

Linux desktop scientific workbench with Tauri, Rust and TypeScript.

## Working on this repository

- Keep domain responsibilities and interface contracts explicit.
- Maintain documented units, parameter conventions, error handling and validation fixtures.
- Add tests for changed behavior and boundary conditions.
- For numerical changes, record reference comparisons and tolerances.
- For optimization changes, compare elapsed time, peak memory and numerical agreement.
- Keep dependency releases and contracts compatible with their documented versions.

## Checks

```bash
node --experimental-strip-types --test tests/*.test.ts
```

See [requirements](SPECIFICATIONS.md), [architecture](ARCHITECTURE.md) and [validation](docs/VALIDATION.md).
