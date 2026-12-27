// SPDX-License-Identifier: GPL-3.0-only
import assert from "node:assert/strict";
import { test } from "node:test";
import { validatePluginManifest } from "../src/contracts.ts";

test("valid local manifest", () => {
  assert.equal(validatePluginManifest({ id: "sample.model", apiVersion: 1, displayName: "Sample", capabilities: ["simulate"] }).id, "sample.model");
});

test("reject incompatible version", () => {
  assert.throws(() => validatePluginManifest({ id: "sample.model", apiVersion: 2, displayName: "Sample", capabilities: [] }));
});

test("reject duplicate capabilities", () => {
  assert.throws(() => validatePluginManifest({ id: "sample.model", apiVersion: 1, displayName: "Sample", capabilities: ["simulate", "simulate"] }));
});
