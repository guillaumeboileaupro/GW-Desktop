# GW-Desktop

Linux desktop scientific workbench with Tauri, Rust and TypeScript.

## Scope

Local user interface for selecting installed scientific packages, configuring reproducible jobs, inspecting diagnostics and exporting results.

## Development status

The initial TypeScript contracts validate local plugin manifests. The Tauri application and execution integration are development milestones.

## Technology

Rust-first production on Linux; independent C++20 scientific and CUDA/ROCm backends where justified. Python is a reference, notebook/CLI interface or framework-specific adapter, not the sole production engine. PyO3 binds Rust and pybind11 binds C++; common versioned data contracts, parallel CPU and distributed Slurm/HTCondor task design are required from the start. No unconditional CUDA dependency or silent backend fallback.

Keep Tauri/Rust backend and TypeScript frontend. Invoke versioned native Rust/C++ scientific jobs through GW-Compute; Python notebooks/CLI integration is optional and not required for desktop execution.

## Dependencies

| Repository | Integration role |
| --- | --- |
| [GW-Compute](https://github.com/guillaumeboileaupro/GW-Compute) | Planned required integration dependency |
| [GW-Core](https://github.com/guillaumeboileaupro/GW-Core) | Optional adapter or integration |
| [GW-Sources](https://github.com/guillaumeboileaupro/GW-Sources) | Optional adapter or integration |
| [GW-Cosmology](https://github.com/guillaumeboileaupro/GW-Cosmology) | Optional adapter or integration |
| [LISA-Noise](https://github.com/guillaumeboileaupro/LISA-Noise) | Optional adapter or integration |
| [LISA-TDI](https://github.com/guillaumeboileaupro/LISA-TDI) | Optional adapter or integration |
| [LISA-Source](https://github.com/guillaumeboileaupro/LISA-Source) | Optional adapter or integration |
| [LISA-Cosmology](https://github.com/guillaumeboileaupro/LISA-Cosmology) | Optional adapter or integration |
| [CATpyLISA](https://github.com/guillaumeboileaupro/CATpyLISA) | Optional adapter or integration |
| [DWDs](https://github.com/guillaumeboileaupro/DWDs) | Optional adapter or integration |
| [EMRIs](https://github.com/guillaumeboileaupro/EMRIs) | Optional adapter or integration |
| [LISA-ML-DL](https://github.com/guillaumeboileaupro/LISA-ML-DL) | Optional adapter or integration |
| [ET-Instrument](https://github.com/guillaumeboileaupro/ET-Instrument) | Optional adapter or integration |
| [ET-Source](https://github.com/guillaumeboileaupro/ET-Source) | Optional adapter or integration |
| [ET-Cosmology](https://github.com/guillaumeboileaupro/ET-Cosmology) | Optional adapter or integration |
| [ET-ML-DL](https://github.com/guillaumeboileaupro/ET-ML-DL) | Optional adapter or integration |

## Development

```bash
node --experimental-strip-types --test tests/*.test.ts
```

- [Requirements](SPECIFICATIONS.md)
- [Architecture](ARCHITECTURE.md)
- [Development plan](DEV_PLAN.md)
- [Tasks](TODO.md)
- [Validation](docs/VALIDATION.md)
- [User workflows](docs/USER_EXPERIENCE.md)
- [Notebook interface](docs/NOTEBOOK_INTERFACE.md)

## Licence

GPL-3.0-only. See [LICENSE](LICENSE).
