// SPDX-License-Identifier: GPL-3.0-only
export type Observable = "strain" | "fractional_frequency" | "normalized_path_length" |
  "frequency_fluctuation" | "seismic_velocity" | "displacement" | "acceleration";
export type SpectralKind = "theoretical_psd" | "periodogram" | "welch_csd";

export interface SpectralView {
  observable: Observable;
  calibrationId: string;
  channelBasis: string;
  kind: SpectralKind;
  sidedness: "one-sided";
  bandHz: readonly [number, number];
}

const units: Record<Observable, string> = {
  strain: "Hz^-1",
  fractional_frequency: "Hz^-1",
  normalized_path_length: "Hz^-1",
  frequency_fluctuation: "Hz^2/Hz",
  seismic_velocity: "(m/s)^2/Hz",
  displacement: "m^2/Hz",
  acceleration: "(m/s^2)^2/Hz",
};
const names: Record<SpectralKind, string> = {
  theoretical_psd: "Theoretical PSD",
  periodogram: "Periodogram",
  welch_csd: "Welch spectral estimate",
};

export function describeSpectrum(view: SpectralView): { label: string; unit: string } {
  if (!Object.hasOwn(units, view.observable) || !Object.hasOwn(names, view.kind) ||
      view.sidedness !== "one-sided" || !view.calibrationId.trim() || !view.channelBasis.trim() ||
      view.bandHz.length !== 2 || !view.bandHz.every(Number.isFinite) ||
      view.bandHz[0] < 0 || view.bandHz[0] >= view.bandHz[1]) {
    throw new TypeError("Invalid spectral view metadata");
  }
  return { label: names[view.kind], unit: units[view.observable] };
}

export function comparableBand(a: SpectralView, b: SpectralView): readonly [number, number] {
  describeSpectrum(a);
  describeSpectrum(b);
  if (a.observable !== b.observable || a.calibrationId !== b.calibrationId ||
      a.channelBasis !== b.channelBasis || a.sidedness !== b.sidedness) {
    throw new TypeError("Spectral observable, calibration or channel basis is incompatible");
  }
  const lower = Math.max(a.bandHz[0], b.bandHz[0]);
  const upper = Math.min(a.bandHz[1], b.bandHz[1]);
  if (lower >= upper) throw new RangeError("No common frequency band");
  return [lower, upper];
}
