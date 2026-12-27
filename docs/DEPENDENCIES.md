# Dependency contracts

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

Each integration records the compatible release and shared schema version in its manifest. Package dependency constraints are added only after the referenced artifacts and their interfaces are available. Optional GPU, scheduler, model and framework adapters do not prevent basic independent installation.
