# Validation

The initial TypeScript contracts validate local plugin manifests. The Tauri application and execution integration are development milestones.

| Qualification | Evidence |
| --- | --- |
| Contract tests | Valid and invalid inputs, units, dimensions and schema compatibility. |
| Numerical checks | Explicit reference equations or calculations, independent fixtures and tolerances. |
| Integration | Versioned dependencies and reproducible end-to-end examples. |
| Performance | Input size, CPU/GPU model, wall time, peak memory, precision and scaling. |
| Release | Linux installation, artifact integrity and documented limitations. |

## Domain-specific checks

- UI-01: Represent installed tool capabilities, data inputs, run parameters, status, result provenance and validation state.
- UI-02: Build a Linux desktop frontend with local Rust command boundaries and least-privilege filesystem access.
- UI-03: Allow selecting models, creating experiments, inspecting status, plots and output metadata without depending on every library.
- UI-04: Discover explicitly installed compatible plugins by manifest and version; avoid automatic execution of unknown code.
- UI-05: Submit validated workflows through GW-Compute, show scheduler status, support cancellation and recoverable jobs.
- UI-06: Test configuration, local and HPC execution, failure recovery, reproducible export and Linux packaging.

Scientific results and performance targets are not established by documentation or contract tests alone.
