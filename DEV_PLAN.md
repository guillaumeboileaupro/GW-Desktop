# GW-Desktop - Development plan

## 1. UI-01 - Define workspace and experiment contracts

Represent installed tool capabilities, data inputs, run parameters, status, result provenance and validation state.

**Deliverable:** implementation, documented interface, reproducible tests and validation evidence for this capability.

**Completion:** unit and integration checks pass; any applicable numerical accuracy and resource measurements are recorded.

## 2. UI-02 - Implement Tauri application shell

Build a Linux desktop frontend with local Rust command boundaries and least-privilege filesystem access.

**Deliverable:** implementation, documented interface, reproducible tests and validation evidence for this capability.

**Completion:** unit and integration checks pass; any applicable numerical accuracy and resource measurements are recorded.

## 3. UI-03 - Implement scientific workflow screens

Allow selecting models, creating experiments, inspecting status, plots and output metadata without depending on every library.

**Deliverable:** implementation, documented interface, reproducible tests and validation evidence for this capability.

**Completion:** unit and integration checks pass; any applicable numerical accuracy and resource measurements are recorded.

## 4. UI-04 - Add generic local plugin protocol

Discover explicitly installed compatible plugins by manifest and version; avoid automatic execution of unknown code.

**Deliverable:** implementation, documented interface, reproducible tests and validation evidence for this capability.

**Completion:** unit and integration checks pass; any applicable numerical accuracy and resource measurements are recorded.

## 5. UI-05 - Connect distributed computing

Submit validated workflows through GW-Compute, show scheduler status, support cancellation and recoverable jobs.

**Deliverable:** implementation, documented interface, reproducible tests and validation evidence for this capability.

**Completion:** unit and integration checks pass; any applicable numerical accuracy and resource measurements are recorded.

## 6. UI-06 - Qualify user journeys

Test configuration, local and HPC execution, failure recovery, reproducible export and Linux packaging.

**Deliverable:** implementation, documented interface, reproducible tests and validation evidence for this capability.

**Completion:** unit and integration checks pass; any applicable numerical accuracy and resource measurements are recorded.

## Release sequence

1. Qualify the initial interface and independent synthetic fixtures.
2. Implement the domain-specific functionality and compare against documented references.
3. Integrate compatible dependency releases with contract tests.
4. Qualify Linux distribution artifacts and document limitations.

## Implementation sequence and acceptance

Own local Tauri/Rust/TypeScript workbench, not scientific calculations. Discover capabilities and run installed versioned tools through documented interfaces; support partial installations.

Start with contracts and independently runnable synthetic fixtures. Implement model families in isolation; integrate only compatible interfaces. Run scientific reference comparisons separately from software checks.

| Checkpoint | Parent | Work | Acceptance evidence |
| --- | --- | --- | --- |
| UI-01.1 | UI-01 | Design research workflow navigation | Display available models, data contracts, validation status and optional dependencies, with clear unavailable states. |
| UI-02.1 | UI-02 | Define safe backend command and file boundaries | Use typed requests, explicit file selection, local permissions and no shell command construction from untrusted input. Test path and schema validation. |
| UI-03.1 | UI-03 | Implement experiment configuration and results views | Display units, model version, plot axes, uncertainty, run status, and machine-readable export with provenance. |
| UI-04.1 | UI-04 | Implement plugin discovery and compatibility | Validate optional plugin manifests, contract versions and supported capabilities; do not execute unknown plugins on discovery. |
| UI-05.1 | UI-05 | Develop asynchronous compute interaction | Show local/HPC resource request, queue state, progress, failure, cancellation and restart; test against a mock engine. |

Record the exact test command, input/model versions, expected quantities and tolerance rationale in the validation documentation. Mark a checkpoint complete only when its required evidence exists.

## Native production gate

Rust-first production on Linux; independent C++20 scientific and CUDA/ROCm backends where justified. Python is a reference, notebook/CLI interface or framework-specific adapter, not the sole production engine. PyO3 binds Rust and pybind11 binds C++; common versioned data contracts, parallel CPU and distributed Slurm/HTCondor task design are required from the start. No unconditional CUDA dependency or silent backend fallback.

Keep Tauri/Rust backend and TypeScript frontend. Invoke versioned native Rust/C++ scientific jobs through GW-Compute; Python notebooks/CLI integration is optional and not required for desktop execution.

1. Inventory validated reference kernels and boundary contracts.
2. Implement independent Rust production libraries and C++ scientific/GPU kernels by demonstrated need; expose safe PyO3/pybind11 adapters.
3. Compare against Python/reference physics using versioned constants, data, seeds and tolerances.
4. Measure parallel scaling, memory, deterministic CPU behavior and supported GPU/HPC execution through GW-Compute; preserve Linux-only qualification.

Python-only implementation is not production completion.
