# GW-Desktop - Backlog

- [ ] **UI-01 - Define workspace and experiment contracts**: Represent installed tool capabilities, data inputs, run parameters, status, result provenance and validation state.
- [ ] **UI-02 - Implement Tauri application shell**: Build a Linux desktop frontend with local Rust command boundaries and least-privilege filesystem access.
- [ ] **UI-03 - Implement scientific workflow screens**: Allow selecting models, creating experiments, inspecting status, plots and output metadata without depending on every library.
- [ ] **UI-04 - Add generic local plugin protocol**: Discover explicitly installed compatible plugins by manifest and version; avoid automatic execution of unknown code.
- [ ] **UI-05 - Connect distributed computing**: Submit validated workflows through GW-Compute, show scheduler status, support cancellation and recoverable jobs.
- [ ] **UI-06 - Qualify user journeys**: Test configuration, local and HPC execution, failure recovery, reproducible export and Linux packaging.

## Implementation checkpoints

Complete these checkpoints within their parent tasks; keep the parent open until its acceptance checks are satisfied.

- [ ] **UI-01.1 - Design research workflow navigation**: Display available models, data contracts, validation status and optional dependencies, with clear unavailable states.
- [ ] **UI-02.1 - Define safe backend command and file boundaries**: Use typed requests, explicit file selection, local permissions and no shell command construction from untrusted input. Test path and schema validation.
- [ ] **UI-03.1 - Implement experiment configuration and results views**: Display units, model version, plot axes, uncertainty, run status, and machine-readable export with provenance.
- [ ] **UI-04.1 - Implement plugin discovery and compatibility**: Validate optional plugin manifests, contract versions and supported capabilities; do not execute unknown plugins on discovery.
- [ ] **UI-05.1 - Develop asynchronous compute interaction**: Show local/HPC resource request, queue state, progress, failure, cancellation and restart; test against a mock engine.

## Observation and spectral qualification checkpoints

- [ ] Render a small known time series and its measured periodogram separately from the theoretical PSD overlay; derive axis units from physical observable metadata. Reject overlay of incompatible observable/calibration or channel bases.
- [ ] Display sample count, cadence, duration, frequency resolution and modeled band before launching jobs; show numerical-only versus physically qualified run status, and verify bounded preview memory.

- [x] Implement spectral display metadata and common-band checks for theory, periodogram and Welch estimates; reject incompatible physical observables, calibration or channel basis even when SI units match. `tests/spectralView.test.ts` covers the LISA/ET mismatch and witness velocity density units. Actual plot view and job integration remain open.

## Next integrated scientific milestones (2026-12-29)

- [ ] **UI-03.2**: Implement signal-only, noise-only and mixed time-series/CSD inspection using bounded preview from a GW-Core spectral record. Expose complex cross-spectrum (real/imaginary or magnitude/phase), calibration/response generation, epoch, valid sample mask, and distinguish theory, single periodogram and Welch average. Reject incompatible overlays.
- [ ] **UI-03.3**: Surface explicit physical qualification state and dependency warnings for CReMA harmonic and ET-D mirror pilots; show reproducible parameters and artifact checksums without labeling them validated astrophysical observations. Test unavailable/missing dependencies and exact mixed-spectrum reconstruction display.

## Native-first architecture correction

- [ ] **Native production gate**: Keep Tauri/Rust backend and TypeScript frontend. Invoke versioned native Rust/C++ scientific jobs through GW-Compute; Python notebooks/CLI integration is optional and not required for desktop execution. Record owned native API, shared data schema, independent scientific parity, Linux build, parallel CPU and bounded-memory measurements. Qualify CUDA/ROCm and distributed execution by workload; do not close this gate on documentation or Python-only tests.
- [ ] **Constants and configuration gate**: Audit all physical literals and consume versioned GW-Constants where applicable; retain explicit configuration, reference fixtures and historical parameter sets; test unit and binary64 parity.
