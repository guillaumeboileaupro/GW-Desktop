// SPDX-License-Identifier: GPL-3.0-only
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { exportRunManifest, importRunManifest, readArtifacts, sha256 } from "../src/runManifest.ts";
import { logScale, readColumns, renderSpectrumFigure } from "../src/spectrumFigure.ts";
import { checkFigure, exampleManifest, writeEvidence } from "../scripts/notebook_evidence.ts";

test("evidence passes, is reproducible and never overwrites", async () => {
  const root = await mkdtemp(join(tmpdir(), "gw-desktop-"));
  try {
    const first = await writeEvidence(join(root, "a"));
    assert.equal(first.passed, true);
    assert.deepEqual(await writeEvidence(join(root, "b")), first);
    for (const [name, digest] of Object.entries(first.files_sha256)) {
      assert.equal(sha256(await readFile(join(root, "a", name))), digest);
    }
    await assert.rejects(writeEvidence(join(root, "a")), { code: "EEXIST" });
    const manifest = importRunManifest(await readFile(join(root, "a/manifest.json"), "utf8"));
    await writeFile(join(root, "a/data/spectrum.csv"), "changed");
    await assert.rejects(readArtifacts(manifest, join(root, "a")), /does not match/);
  } finally {
    await rm(root, { recursive: true });
  }
});

test("export is independent of key order", () => {
  const manifest = exampleManifest("x");
  const reversed = Object.fromEntries(Object.entries(manifest).reverse());
  assert.equal(exportRunManifest(importRunManifest(JSON.stringify(reversed))), exportRunManifest(manifest));
});

test("the figure check detects a wrong curve", () => {
  const rows = [0.0001, 0.001, 0.01, 0.1].map(f => [f, 1e-42 * (1 + (0.002 / f) ** 4)]);
  const draw = (factor: number) => {
    const csv = ["frequency_hz,theory_per_hz,estimate_per_hz",
      ...rows.map(([f, s]) => `${f},${s * factor},${s}`)].join("\n");
    const manifest = exampleManifest(csv);
    return renderSpectrumFigure(manifest, manifest.figures[0],
      new Map([["data/spectrum.csv", Buffer.from(csv)]]));
  };
  assert.ok(checkFigure(draw(1)) < 5e-4);
  assert.ok(checkFigure(draw(2)) > 0.3);
});

test("labels cannot inject markup", () => {
  const csv = "frequency_hz,theory_per_hz,estimate_per_hz\n0.001,1,1\n0.01,2,2\n";
  const manifest = exampleManifest(csv);
  manifest.figures[0].title = "<script>alert(1)</script>";
  const svg = renderSpectrumFigure(manifest, manifest.figures[0],
    new Map([["data/spectrum.csv", Buffer.from(csv)]]));
  assert.ok(!svg.includes("<script"));
});

test("logarithmic scale and CSV rules", () => {
  assert.equal(logScale([1, 100], [0, 10])(10), 5);
  assert.deepEqual(readColumns("a,b\n1,2\n3,4\n", "a", "b"), [[1, 2], [3, 4]]);
  for (const csv of ["a,b\n1,2\n", "a,b\n1,0\n2,1\n", "a,b\n2,1\n1,1\n", "a,b\n1,\n2,1\n", "a\n1\n2\n"]) {
    assert.throws(() => readColumns(csv, "a", "b"));
  }
});
