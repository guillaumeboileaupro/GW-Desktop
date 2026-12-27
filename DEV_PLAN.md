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
