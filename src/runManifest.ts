// SPDX-License-Identifier: GPL-3.0-only
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describeSpectrum } from "./spectralView.ts";
import type { SpectralView } from "./spectralView.ts";

export const RUN_SCHEMA = "gw-desktop/run-manifest/1";
export type Qualification = "numerical fixture" | "physically qualified";

export interface Artifact {
  path: string;
  sha256: string;
  bytes: number;
}

export interface Series {
  label: string;
  /** CSV artifact with a header line. */
  artifact: string;
  x: string;
  y: string;
  spectrum: SpectralView;
}

/** Spectra drawn on one pair of logarithmic axes. */
export interface Figure {
  id: string;
  title: string;
  series: Series[];
}

export interface RunManifest {
  schema: typeof RUN_SCHEMA;
  runId: string;
  producer: { name: string; version: string };
  qualification: Qualification;
  configuration: Record<string, string | number | boolean>;
  artifacts: Artifact[];
  figures: Figure[];
}

type Fields = Record<string, unknown>;

function fields(value: unknown, name: string, keys: readonly string[]): Fields {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new TypeError(`${name} must be an object`);
  }
  const found = Object.keys(value);
  for (const key of found) if (!keys.includes(key)) throw new TypeError(`${name}: unknown field ${key}`);
  for (const key of keys) if (!found.includes(key)) throw new TypeError(`${name}: missing field ${key}`);
  return value as Fields;
}

function text(value: unknown, name: string, pattern = /\S/): string {
  if (typeof value !== "string" || !pattern.test(value)) throw new TypeError(`${name} is invalid`);
  return value;
}

function list(value: unknown, name: string): unknown[] {
  if (!Array.isArray(value)) throw new TypeError(`${name} must be an array`);
  return value;
}

function unique(values: string[], name: string): void {
  if (new Set(values).size !== values.length) throw new TypeError(`${name} must be unique`);
}

/** Relative POSIX path that stays inside the run directory. */
function safePath(value: unknown, name: string): string {
  const path = text(value, name, /^[A-Za-z0-9_][A-Za-z0-9._-]*(\/[A-Za-z0-9_][A-Za-z0-9._-]*)*$/);
  return path;
}

function spectrum(value: unknown, name: string): SpectralView {
  const v = fields(value, name,
    ["observable", "calibrationId", "channelBasis", "kind", "sidedness", "bandHz"]);
  const band = list(v.bandHz, `${name}.bandHz`);
  const view = {
    observable: text(v.observable, `${name}.observable`),
    calibrationId: text(v.calibrationId, `${name}.calibrationId`),
    channelBasis: text(v.channelBasis, `${name}.channelBasis`),
    kind: text(v.kind, `${name}.kind`),
    sidedness: text(v.sidedness, `${name}.sidedness`),
    bandHz: [band[0], band[1]],
  } as SpectralView;
  if (band.length !== 2) throw new TypeError(`${name}.bandHz needs two values`);
  describeSpectrum(view);
  return view;
}

export function validateRunManifest(input: unknown): RunManifest {
  const v = fields(input, "manifest",
    ["schema", "runId", "producer", "qualification", "configuration", "artifacts", "figures"]);
  if (v.schema !== RUN_SCHEMA) throw new TypeError("Unsupported run manifest schema");
  const producer = fields(v.producer, "producer", ["name", "version"]);
  if (v.qualification !== "numerical fixture" && v.qualification !== "physically qualified") {
    throw new TypeError("qualification is invalid");
  }
  if (typeof v.configuration !== "object" || v.configuration === null || Array.isArray(v.configuration)) {
    throw new TypeError("configuration must be an object");
  }
  const configuration: RunManifest["configuration"] = {};
  for (const [key, item] of Object.entries(v.configuration)) {
    if (typeof item !== "string" && typeof item !== "boolean" &&
        !(typeof item === "number" && Number.isFinite(item))) {
      throw new TypeError(`configuration.${key} must be a string, finite number or boolean`);
    }
    configuration[key] = item;
  }
  const artifacts = list(v.artifacts, "artifacts").map((item, i): Artifact => {
    const a = fields(item, `artifacts[${i}]`, ["path", "sha256", "bytes"]);
    if (!Number.isSafeInteger(a.bytes) || (a.bytes as number) < 0) {
      throw new TypeError(`artifacts[${i}].bytes is invalid`);
    }
    return {
      path: safePath(a.path, `artifacts[${i}].path`),
      sha256: text(a.sha256, `artifacts[${i}].sha256`, /^[0-9a-f]{64}$/),
      bytes: a.bytes as number,
    };
  });
  unique(artifacts.map(a => a.path), "artifact paths");
  const figures = list(v.figures, "figures").map((item, i): Figure => {
    const f = fields(item, `figures[${i}]`, ["id", "title", "series"]);
    const series = list(f.series, `figures[${i}].series`).map((entry, j): Series => {
      const name = `figures[${i}].series[${j}]`;
      const s = fields(entry, name, ["label", "artifact", "x", "y", "spectrum"]);
      const artifact = safePath(s.artifact, `${name}.artifact`);
      if (!artifacts.some(a => a.path === artifact)) {
        throw new TypeError(`${name} refers to an undeclared artifact`);
      }
      return { label: text(s.label, `${name}.label`), artifact, x: text(s.x, `${name}.x`),
               y: text(s.y, `${name}.y`), spectrum: spectrum(s.spectrum, `${name}.spectrum`) };
    });
    if (series.length === 0) throw new TypeError(`figures[${i}] has no series`);
    return { id: text(f.id, `figures[${i}].id`, /^[a-z][a-z0-9-]*$/),
             title: text(f.title, `figures[${i}].title`), series };
  });
  unique(figures.map(f => f.id), "figure identifiers");
  return {
    schema: RUN_SCHEMA,
    runId: text(v.runId, "runId", /^[a-z0-9][a-z0-9._-]*$/),
    producer: { name: text(producer.name, "producer.name"),
                version: text(producer.version, "producer.version") },
    qualification: v.qualification, configuration, artifacts, figures,
  };
}

function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a < b ? -1 : 1)
    .map(([key, item]) => [key, sorted(item)]));
}

/** Canonical JSON text: sorted keys, two-space indentation, final newline. */
export function exportRunManifest(manifest: RunManifest): string {
  return JSON.stringify(sorted(validateRunManifest(manifest)), null, 2) + "\n";
}

export function importRunManifest(json: string): RunManifest {
  return validateRunManifest(JSON.parse(json));
}

export function sha256(content: string | Uint8Array): string {
  return createHash("sha256").update(content).digest("hex");
}

/** Read every declared artifact once and check its size and digest. */
export async function readArtifacts(manifest: RunManifest, directory: string): Promise<Map<string, Buffer>> {
  const contents = new Map<string, Buffer>();
  for (const artifact of manifest.artifacts) {
    const content = await readFile(join(directory, artifact.path));
    if (content.length !== artifact.bytes || sha256(content) !== artifact.sha256) {
      throw new Error(`Artifact does not match the manifest: ${artifact.path}`);
    }
    contents.set(artifact.path, content);
  }
  return contents;
}
