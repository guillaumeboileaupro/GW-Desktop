# GW-Desktop - Development guide

## Scope

Linux desktop scientific workbench with Tauri, Rust and TypeScript.

## Ownership and interface boundaries

Own local Tauri/Rust/TypeScript workbench, not scientific calculations. Discover capabilities and run installed versioned tools through documented interfaces; support partial installations.

## Working on this repository

- Keep domain responsibilities and interface contracts explicit.
- Maintain documented units, parameter conventions, error handling and validation fixtures.
- Add tests for changed behavior and boundary conditions.
- For numerical changes, record reference comparisons and tolerances.
- For optimization changes, compare elapsed time, peak memory and numerical agreement.
- Keep dependency releases and contracts compatible with their documented versions.

## Development sequence

1. Select a task and checkpoint in [TODO.md](TODO.md); read its acceptance criteria in [DEV_PLAN.md](DEV_PLAN.md).
2. Define input/output contracts, units, supported domain, failure states and the smallest independent fixture before implementing behavior.
3. Keep optional backends independently installable. Compare scientifically meaningful outputs using an independently justified tolerance; record runtime and peak memory for performance changes.
4. Extend tests for normal, boundary and invalid cases. Distinguish contract fixtures from physical reference results. Update the matching task only when evidence exists.

## Domain priorities

- UI-01.1: Design research workflow navigation.
- UI-02.1: Define safe backend command and file boundaries.
- UI-03.1: Implement experiment configuration and results views.
- UI-04.1: Implement plugin discovery and compatibility.
- UI-05.1: Develop asynchronous compute interaction.

## Checks

```bash
node --experimental-strip-types --test tests/*.test.ts
```

See [requirements](SPECIFICATIONS.md), [architecture](ARCHITECTURE.md) and [validation](docs/VALIDATION.md).

## Native production and shared constants (architecture decision 2026-12-27)

Rust-first production on Linux; independent C++20 scientific and CUDA/ROCm backends where justified. Python is a reference, notebook/CLI interface or framework-specific adapter, not the sole production engine. PyO3 binds Rust and pybind11 binds C++; common versioned data contracts, parallel CPU and distributed Slurm/HTCondor task design are required from the start. No unconditional CUDA dependency or silent backend fallback.

Keep Tauri/Rust backend and TypeScript frontend. Invoke versioned native Rust/C++ scientific jobs through GW-Compute; Python notebooks/CLI integration is optional and not required for desktop execution.

Use a pinned GW-Constants catalog for production physical literals; do not replace independent reference tests, versioned historical inputs or adjustable model parameters. New numerical production work must include a native path and independent equivalence, resource and deployment checks. Existing Python implementations remain references until corresponding native gates pass.
