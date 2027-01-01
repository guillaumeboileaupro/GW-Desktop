# Notebook interface

This page lists the GW-Desktop interfaces that scientific notebooks can use, the evidence available for them and what remains unqualified. Notebooks call these functions; they do not reimplement them.

## Installation

GW-Desktop has no published release. Pin a full commit SHA and record it with the notebook output:

```bash
git clone https://github.com/guillaumeboileaupro/GW-Desktop.git && cd GW-Desktop
git checkout <commit>
node --version
```

Node.js 22.6 or later is the only requirement. There is no package to install and no Python: import, verification and drawing run in the desktop's own TypeScript code.

## Reproducible evidence

```bash
node --experimental-strip-types scripts/notebook_evidence.ts results/gw-desktop
```

The command creates a new directory, prints the evidence and exits with status 1 if a check fails. It needs no network and less than one second. The seed is fixed in the script.

| File | Content |
| --- | --- |
| `manifest.json` | Example run manifest; schema `gw-desktop/run-manifest/1` |
| `data/spectrum.csv` | `frequency_hz`, `theory_per_hz`, `estimate_per_hz`: 121 generated points |
| `spectrum.svg` | The figure, drawn from the imported manifest |
| `evidence.json` | Configuration, Node.js version, check values with limits, file digests; schema `gw-desktop/run-evidence/1` |

| Check | Limit | Meaning |
| --- | --- | --- |
| Round-trip mismatches | 0 | Export, import and export again give the same text |
| Figure error | 5e-4 decades | The model curve, read back from the SVG with its tick labels, equals the analytic spectrum |
| Invalid runs accepted | 0 | Thirteen altered runs are refused: wrong schema, unknown or missing fields, unsafe paths, undeclared files, two-sided spectra, wrong digest or size, mixed channel bases or observables, missing column, data outside the declared band |

Repeated runs in the same environment give identical files. Other library or CPU versions can change the last digits, so compare values with tolerances and digests only within one environment.

## Exchange of runs

A notebook or a native tool can write a run directory with `manifest.json` and its CSV files. This command verifies it and draws the figures into a new directory:

```bash
node --experimental-strip-types scripts/render_run.ts RUN_DIRECTORY NEW_DIRECTORY
```

| Manifest field | Content |
| --- | --- |
| `schema`, `runId` | `gw-desktop/run-manifest/1` and a lower-case identifier |
| `producer` | `name` and `version` of the tool; use a commit SHA when there is no release |
| `qualification` | `numerical fixture` or `physically qualified`, as declared by the producer; it is shown on the figure |
| `configuration` | Flat map of strings, finite numbers and booleans |
| `artifacts` | `path` relative to the run directory, `sha256`, `bytes` |
| `figures` | `id`, `title` and `series`; each series has `label`, `artifact`, the CSV columns `x` (Hz) and `y`, and `spectrum` with observable, calibration, channel basis, kind, sidedness and band in Hz |

All fields are required and unknown fields are refused. Paths cannot leave the run directory. Importing a manifest never executes anything. Digests detect changed files; they do not prove who wrote them, so the desktop does not confirm a declared qualification.

## Supported interfaces

| Interface | Input | Output |
| --- | --- | --- |
| `runManifest.ts`: `importRunManifest`, `exportRunManifest` | JSON text, or a manifest | Validated manifest, or canonical JSON with sorted keys |
| `runManifest.ts`: `readArtifacts` | Manifest and run directory | File contents, after size and SHA-256 verification |
| `spectrumFigure.ts`: `renderSpectrumFigure` | Manifest, figure and contents | Standalone SVG text |
| `spectralView.ts`: `describeSpectrum`, `comparableBand` | Spectral metadata | Label, unit and common band |
| `contracts.ts`: `validatePluginManifest` | Plugin manifest | Validated plugin manifest |

Conventions: spectra are one-sided. The unit on the axis follows from the declared observable, for example Hz^-1 for strain. Curves share axes only if observable, calibration and channel basis agree. Both axes are logarithmic, so values must be positive and finite.

## Qualification status and blockers

The evidence level is **numerical fixture**. The spectrum is a white floor with an f^-4 rise, plus generated scatter. It is not an instrument model. All content is generated under GPL-3.0-only; no external data are used.

| Open item | Consequence for notebooks |
| --- | --- |
| UI-02, application shell | No desktop window yet; import and drawing run as commands |
| UI-03.1, result views | Only spectra on logarithmic axes; no uncertainty band, time series or interaction |
| UI-05.1, compute interaction | Manifests describe finished runs; nothing starts or follows a job |
| UI-06, user journeys | No Linux package |
