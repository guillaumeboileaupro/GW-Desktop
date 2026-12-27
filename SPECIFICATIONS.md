# GW-Desktop - Requirements

## Purpose

Linux desktop scientific workbench with Tauri, Rust and TypeScript.

## Deliverables

Local user interface for selecting installed scientific packages, configuring reproducible jobs, inspecting diagnostics and exporting results.

## Functional requirements

### UI-01 - Define workspace and experiment contracts

Represent installed tool capabilities, data inputs, run parameters, status, result provenance and validation state.

### UI-02 - Implement Tauri application shell

Build a Linux desktop frontend with local Rust command boundaries and least-privilege filesystem access.

### UI-03 - Implement scientific workflow screens

Allow selecting models, creating experiments, inspecting status, plots and output metadata without depending on every library.

### UI-04 - Add generic local plugin protocol

Discover explicitly installed compatible plugins by manifest and version; avoid automatic execution of unknown code.

### UI-05 - Connect distributed computing

Submit validated workflows through GW-Compute, show scheduler status, support cancellation and recoverable jobs.

### UI-06 - Qualify user journeys

Test configuration, local and HPC execution, failure recovery, reproducible export and Linux packaging.

## Quality requirements

- Inputs, units, conventions and supported parameter domains are documented.
- Invalid inputs fail explicitly rather than producing ambiguous results.
- Public interfaces, configuration schemas and release compatibility are tested.
- Numerical claims require reproducible reference calculations and documented tolerances.
- Performance evidence includes elapsed time, memory use, data size and numerical agreement.
- Linux releases include installation and direct-use examples.

## Operational acceptance

The [implementation sequence](DEV_PLAN.md#implementation-sequence-and-acceptance) defines concrete, independently testable checkpoints for the functional requirements. The [backlog](TODO.md#implementation-checkpoints) tracks the corresponding implementation status.
