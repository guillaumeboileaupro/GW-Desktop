# GW-Desktop - Architecture

## Responsibilities

Linux desktop scientific workbench with Tauri, Rust and TypeScript.

Local user interface for selecting installed scientific packages, configuring reproducible jobs, inspecting diagnostics and exporting results.

## Component boundary

Own local Tauri/Rust/TypeScript workbench, not scientific calculations. Discover capabilities and run installed versioned tools through documented interfaces; support partial installations.

The scientific or technical implementation owns its domain contracts and exposes tested interfaces. Data formats may vary by workload but shared schema versions, units, axes and provenance remain explicit. Native implementations use stable data interfaces and are independently validated. Release dependencies are versioned only when compatible artifacts exist; the initial integration contracts do not imply that dependencies have already been released.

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

```mermaid
flowchart TD
  USER[User workflow] --> API[Public or local interface]
  API --> IMPL[GW-Desktop implementation]
  IMPL --> OUT[GW-Desktop results and diagnostics]
  IMPL --> DEP0[GW-Compute]
  IMPL -. optional .-> OPT0[GW-Core]
  IMPL -. optional .-> OPT1[GW-Sources]
  IMPL -. optional .-> OPT2[GW-Cosmology]
  IMPL -. optional .-> OPT3[LISA-Noise]
  IMPL -. optional .-> OPT4[LISA-TDI]
  IMPL -. optional .-> OPT5[LISA-Source]
  IMPL -. optional .-> OPT6[LISA-Cosmology]
  IMPL -. optional .-> OPT7[CATpyLISA]
  IMPL -. optional .-> OPT8[DWDs]
  IMPL -. optional .-> OPT9[EMRIs]
  IMPL -. optional .-> OPT10[LISA-ML-DL]
  IMPL -. optional .-> OPT11[ET-Instrument]
  IMPL -. optional .-> OPT12[ET-Source]
  IMPL -. optional .-> OPT13[ET-Cosmology]
  IMPL -. optional .-> OPT14[ET-ML-DL]
```

## Execution

Rust-first production on Linux; independent C++20 scientific and CUDA/ROCm backends where justified. Python is a reference, notebook/CLI interface or framework-specific adapter, not the sole production engine. PyO3 binds Rust and pybind11 binds C++; common versioned data contracts, parallel CPU and distributed Slurm/HTCondor task design are required from the start. No unconditional CUDA dependency or silent backend fallback.

Keep Tauri/Rust backend and TypeScript frontend. Invoke versioned native Rust/C++ scientific jobs through GW-Compute; Python notebooks/CLI integration is optional and not required for desktop execution.

## Versioning

- Independent semantic-versioned releases.
- Version constraints and schema compatibility tests before adding runtime dependencies.
- Native bindings are optional until their platform builds and numerical checks pass.
- No circular dependency between implementation packages.


## Shared physical constants

Consume [GW-Constants](https://github.com/guillaumeboileaupro/GW-Constants) at a pinned compatible catalog version when physical or detector reference values are needed. Do not introduce local duplicates. Keep explicit model parameters, actual orbits, and historical reproduction fixtures distinct from the universal catalog.
