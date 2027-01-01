// SPDX-License-Identifier: GPL-3.0-only
// Write a small example run, import it again and check manifest and figure.
//
//   node --experimental-strip-types scripts/notebook_evidence.ts NEW_DIRECTORY
//
// Exit status 1 if a check fails. No Python and no package is needed.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { exportRunManifest, importRunManifest, readArtifacts, RUN_SCHEMA, sha256 } from "../src/runManifest.ts";
import type { RunManifest } from "../src/runManifest.ts";
import { renderSpectrumFigure } from "../src/spectrumFigure.ts";
import { renderRun } from "./render_run.ts";

export const EVIDENCE_SCHEMA = "gw-desktop/run-evidence/1";
const config = { averages: 64, corner_hz: 0.002, floor_per_hz: 1e-42, points: 121, seed: 20270101 };
const band: [number, number] = [0.0001, 0.1];

/** Illustrative spectrum: a white floor with an f^-4 rise below the corner. */
const model = (f: number) => config.floor_per_hz * (1 + (config.corner_hz / f) ** 4);

/** Mulberry32 generator, uniform in (0, 1]. */
function uniform(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (((t ^ (t >>> 14)) >>> 0) + 1) / 2 ** 32;
  };
}

function exampleCsv(): string {
  const next = uniform(config.seed);
  const rows = ["frequency_hz,theory_per_hz,estimate_per_hz"];
  for (let i = 0; i < config.points; i++) {
    const f = i === 0 ? band[0] : i === config.points - 1 ? band[1]
      : band[0] * (band[1] / band[0]) ** (i / (config.points - 1));
    let sum = 0;
    for (let k = 0; k < config.averages; k++) sum -= Math.log(next());
    rows.push([f, model(f), model(f) * sum / config.averages].join(","));
  }
  return rows.join("\n") + "\n";
}

export function exampleManifest(csv: string): RunManifest {
  const common = { observable: "strain", calibrationId: "example", channelBasis: "single",
                   sidedness: "one-sided", bandHz: band } as const;
  return {
    schema: RUN_SCHEMA, runId: "example-spectrum",
    producer: { name: "gw-desktop", version: "0.1.0-dev.0" },
    qualification: "numerical fixture", configuration: { ...config },
    artifacts: [{ path: "data/spectrum.csv", sha256: sha256(csv), bytes: Buffer.byteLength(csv) }],
    figures: [{ id: "spectrum", title: "Illustrative strain spectrum", series: [
      { label: "Estimate", artifact: "data/spectrum.csv", x: "frequency_hz", y: "estimate_per_hz",
        spectrum: { ...common, kind: "welch_csd" } },
      { label: "Model", artifact: "data/spectrum.csv", x: "frequency_hz", y: "theory_per_hz",
        spectrum: { ...common, kind: "theoretical_psd" } },
    ] }],
  };
}

/** Read a curve back from the SVG alone, using its tick labels as the scale. */
export function digitize(svg: string, series: number): [number, number][] {
  const ticks = (pattern: RegExp) => [...svg.matchAll(pattern)].map(m => [Number(m[1]), Number(m[2])]);
  const axis = (t: number[][]) => {
    const [p, e] = t[0], [q, g] = t[t.length - 1];
    return (pixel: number) => 10 ** (e + (pixel - p) * (g - e) / (q - p));
  };
  const x = axis(ticks(/<text x="([\d.]+)" y="[\d.]+" text-anchor="middle">1e(-?\d+)</g));
  const y = axis(ticks(/<text x="[\d.]+" y="([\d.]+)" dy="4" text-anchor="end">1e(-?\d+)</g));
  const points = svg.match(new RegExp(`data-series="${series}" points="([^"]+)"`))?.[1];
  if (!points) throw new Error("curve not found");
  return points.split(" ").map(p => p.split(",").map(Number)).map(([a, b]) => [x(a), y(b)]);
}

export function checkFigure(svg: string): number {
  return digitize(svg, 1).reduce((worst, [f, s]) =>
    Math.max(worst, Math.abs(Math.log10(s / model(f)))), 0);
}

/** One changed field: path and new value. `undefined` removes the field. */
type Change = [path: (string | number)[], value: unknown];

function changed(manifest: RunManifest, [path, value]: Change): string {
  const copy: unknown = structuredClone(manifest);
  let parent = copy as Record<string | number, unknown>;
  for (const key of path.slice(0, -1)) parent = parent[key] as Record<string | number, unknown>;
  parent[path[path.length - 1]] = value;
  return JSON.stringify(copy);
}

/** Malformed documents that must be refused. */
const malformed: Record<string, Change> = {
  schema_version: [["schema"], "gw-desktop/run-manifest/2"],
  unknown_field: [["command"], "run"],
  missing_qualification: [["qualification"], undefined],
  parent_path: [["artifacts", 0, "path"], "../spectrum.csv"],
  absolute_path: [["artifacts", 0, "path"], "/etc/hostname"],
  undeclared_artifact: [["figures", 0, "series", 0, "artifact"], "data/other.csv"],
  two_sided: [["figures", 0, "series", 0, "spectrum", "sidedness"], "two-sided"],
};
/** Valid documents whose content or figure must be refused. */
const inconsistent: Record<string, Change> = {
  digest: [["artifacts", 0, "sha256"], "0".repeat(64)],
  size: [["artifacts", 0, "bytes"], 1],
  channel_basis: [["figures", 0, "series", 1, "spectrum", "channelBasis"], "AET"],
  observable: [["figures", 0, "series", 1, "spectrum", "observable"], "fractional_frequency"],
  column: [["figures", 0, "series", 0, "y"], "absent"],
  band: [["figures", 0, "series", 0, "spectrum", "bandHz"], [0.001, 0.1]],
};

async function rejected(action: () => unknown): Promise<boolean> {
  try { await action(); return false; } catch { return true; }
}

export async function writeEvidence(directory: string) {
  await mkdir(directory);
  await mkdir(join(directory, "data"));
  const csv = exampleCsv(), manifest = exampleManifest(csv), json = exportRunManifest(manifest);
  await writeFile(join(directory, "data/spectrum.csv"), csv);
  await writeFile(join(directory, "manifest.json"), json);
  const svg = (await renderRun(directory)).get("spectrum");
  if (svg === undefined) throw new Error("figure is missing");
  await writeFile(join(directory, "spectrum.svg"), svg);

  let accepted = 0;
  for (const change of Object.values(malformed)) {
    const copy = changed(manifest, change);
    accepted += Number(!await rejected(() => importRunManifest(copy)));
  }
  for (const change of Object.values(inconsistent)) {
    const valid = importRunManifest(changed(manifest, change));
    accepted += Number(!await rejected(async () =>
      renderSpectrumFigure(valid, valid.figures[0], await readArtifacts(valid, directory))));
  }
  const values: Record<string, [number, number]> = {
    round_trip_mismatches: [Number(exportRunManifest(importRunManifest(json)) !== json), 0],
    figure_error_decades: [checkFigure(svg), 5e-4],
    invalid_runs_accepted: [accepted, 0],
  };
  const checks = Object.fromEntries(Object.entries(values)
    .map(([name, [value, limit]]) => [name, { value, limit, passed: value <= limit }]));
  const files: Record<string, string> = {};
  for (const name of ["data/spectrum.csv", "manifest.json", "spectrum.svg"]) {
    files[name] = sha256(await readFile(join(directory, name)));
  }
  const evidence = {
    schema: EVIDENCE_SCHEMA, qualification: "numerical fixture", configuration: config,
    environment: { node: process.version, platform: process.platform, machine: process.arch },
    checks, files_sha256: files, passed: Object.values(checks).every(c => c.passed),
  };
  await writeFile(join(directory, "evidence.json"), JSON.stringify(evidence, null, 2) + "\n");
  return evidence;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [output, ...rest] = process.argv.slice(2);
  if (!output || rest.length) throw new Error("expected NEW_DIRECTORY");
  const evidence = await writeEvidence(output);
  console.log(JSON.stringify(evidence, null, 2));
  process.exitCode = evidence.passed ? 0 : 1;
}
