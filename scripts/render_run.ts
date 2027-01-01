// SPDX-License-Identifier: GPL-3.0-only
// Import a run directory, verify it and draw its figures.
//
//   node --experimental-strip-types scripts/render_run.ts RUN_DIRECTORY NEW_DIRECTORY
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { importRunManifest, readArtifacts } from "../src/runManifest.ts";
import { renderSpectrumFigure } from "../src/spectrumFigure.ts";

/** Return SVG text by figure identifier. Nothing is written. */
export async function renderRun(directory: string): Promise<Map<string, string>> {
  const manifest = importRunManifest(await readFile(join(directory, "manifest.json"), "utf8"));
  const contents = await readArtifacts(manifest, directory);
  return new Map(manifest.figures.map(f => [f.id, renderSpectrumFigure(manifest, f, contents)]));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [run, output, ...rest] = process.argv.slice(2);
  if (!run || !output || rest.length) throw new Error("expected RUN_DIRECTORY NEW_DIRECTORY");
  const figures = await renderRun(run);
  await mkdir(output);
  for (const [id, svg] of figures) await writeFile(join(output, `${id}.svg`), svg);
  console.log([...figures.keys()].map(id => join(output, `${id}.svg`)).join("\n"));
}
