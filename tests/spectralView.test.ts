// SPDX-License-Identifier: GPL-3.0-only
import assert from "node:assert/strict";
import { test } from "node:test";
import { comparableBand, describeSpectrum } from "../src/spectralView.ts";
import type { SpectralView } from "../src/spectralView.ts";

const theoretical: SpectralView = {
  observable: "fractional_frequency", calibrationId: "TDI2-y", channelBasis: "AET",
  kind: "theoretical_psd", sidedness: "one-sided", bandHz: [0.0001, 0.1],
};
const estimate: SpectralView = {
  ...theoretical, kind: "periodogram", bandHz: [0.0002, 0.08],
};
test("distinguish theory and one realization", () => {
  assert.deepEqual(describeSpectrum(theoretical), { label: "Theoretical PSD", unit: "Hz^-1" });
  assert.deepEqual(describeSpectrum(estimate), { label: "Periodogram", unit: "Hz^-1" });
  assert.deepEqual(comparableBand(theoretical, estimate), [0.0002, 0.08]);
});
test("reject dimensionless but physically different observables", () => {
  assert.throws(() => comparableBand(theoretical, { ...estimate, observable: "strain" }));
  assert.throws(() => comparableBand(theoretical, { ...estimate, calibrationId: "TDI1-y" }));
  assert.throws(() => comparableBand(theoretical, { ...estimate, channelBasis: "XYZ" }));
  assert.throws(() => comparableBand(theoretical, { ...estimate, bandHz: [0.2, 0.3] }));
});
test("witness velocity has mechanical units", () => {
  assert.equal(describeSpectrum({ ...estimate, observable: "seismic_velocity" }).unit, "(m/s)^2/Hz");
});
