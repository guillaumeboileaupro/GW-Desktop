# GW-Desktop

Linux desktop scientific workbench with Tauri, Rust and TypeScript.

## Scope

Local user interface for selecting installed scientific packages, configuring reproducible jobs, inspecting diagnostics and exporting results.

## Development status

The initial TypeScript contracts validate local plugin manifests. The Tauri application and execution integration are development milestones.

## Technology

Tauri, Rust, TypeScript. Linux is the target platform. Software releases are distributed through GitHub Releases and applicable Python and Conda package channels.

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

## Licence

GPL-3.0-only. See [LICENSE](LICENSE).
