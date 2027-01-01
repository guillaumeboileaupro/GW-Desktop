// SPDX-License-Identifier: GPL-3.0-only
import { comparableBand, describeSpectrum } from "./spectralView.ts";
import type { Figure, RunManifest, Series } from "./runManifest.ts";

const width = 720, height = 440;
const left = 90, right = 20, top = 50, bottom = 60;
const colors = ["#0072b2", "#d55e00", "#009e73", "#cc79a7"];
const dashes = ["", "8 4", "2 3", "8 3 2 3"];

/** Two named columns of a simple CSV file, as positive finite numbers. */
export function readColumns(csv: string, x: string, y: string): [number, number][] {
  const lines = csv.trimEnd().split("\n");
  const header = lines[0].split(",");
  const ix = header.indexOf(x), iy = header.indexOf(y);
  if (ix < 0 || iy < 0) throw new TypeError(`CSV column not found: ${ix < 0 ? x : y}`);
  const points = lines.slice(1).map((line): [number, number] => {
    const cells = line.split(",");
    if (cells.length !== header.length || !cells[ix].trim() || !cells[iy].trim()) {
      throw new TypeError("CSV row has missing cells");
    }
    return [Number(cells[ix]), Number(cells[iy])];
  });
  if (points.length < 2) throw new TypeError("A series needs at least two points");
  points.forEach(([a, b], i) => {
    if (!Number.isFinite(a) || !Number.isFinite(b) || a <= 0 || b <= 0) {
      throw new RangeError("Logarithmic axes need positive finite values");
    }
    if (i > 0 && a <= points[i - 1][0]) throw new RangeError("Frequencies must increase");
  });
  return points;
}

/** Map a value to pixels on a logarithmic axis. */
export function logScale(domain: readonly [number, number], range: readonly [number, number]) {
  const low = Math.log10(domain[0]), high = Math.log10(domain[1]);
  return (value: number) => range[0] + (Math.log10(value) - low) / (high - low) * (range[1] - range[0]);
}

const escape = (value: string) => value.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

function decades(domain: readonly [number, number]): number[] {
  const first = Math.ceil(Math.log10(domain[0]) - 1e-9), last = Math.floor(Math.log10(domain[1]) + 1e-9);
  const step = Math.max(1, Math.ceil((last - first) / 8));
  return Array.from({ length: Math.floor((last - first) / step) + 1 }, (_, i) => first + i * step);
}

/** Render comparable spectra as a standalone SVG without scripts or links. */
export function renderSpectrumFigure(manifest: RunManifest, figure: Figure,
                                     contents: ReadonlyMap<string, Uint8Array>): string {
  const reference = figure.series[0].spectrum;
  for (const series of figure.series) comparableBand(reference, series.spectrum);
  const data = figure.series.map((series: Series) => {
    const content = contents.get(series.artifact);
    if (!content) throw new Error(`Artifact was not read: ${series.artifact}`);
    const points = readColumns(new TextDecoder().decode(content), series.x, series.y);
    const [low, high] = series.spectrum.bandHz;
    if (points[0][0] < low || points[points.length - 1][0] > high) {
      throw new RangeError(`Series leaves its declared band: ${series.label}`);
    }
    return points;
  });
  const all = data.flat();
  const domain = (index: 0 | 1): [number, number] => {
    const values = all.map(p => p[index]);
    const low = values.reduce((a, b) => Math.min(a, b)), high = values.reduce((a, b) => Math.max(a, b));
    return index === 0 ? [low, high]
      : [10 ** Math.floor(Math.log10(low)), 10 ** (Math.floor(Math.log10(high)) + 1)];
  };
  const xDomain = domain(0), yDomain = domain(1);
  const x = logScale(xDomain, [left, width - right]), y = logScale(yDomain, [height - bottom, top]);
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" ` +
      `font-family="sans-serif" font-size="13">`,
    `<title>${escape(figure.title)}</title>`,
    `<rect width="${width}" height="${height}" fill="#ffffff"/>`,
    `<text x="${left}" y="20" font-size="15">${escape(figure.title)}</text>`,
    `<text x="${left}" y="38" fill="#555555">${escape(`${manifest.runId}, ${manifest.qualification}`)}</text>`,
  ];
  for (const e of decades(xDomain)) {
    const px = x(10 ** e).toFixed(2);
    out.push(`<line x1="${px}" x2="${px}" y1="${top}" y2="${height - bottom}" stroke="#dddddd"/>`,
      `<text x="${px}" y="${height - bottom + 18}" text-anchor="middle">1e${e}</text>`);
  }
  for (const e of decades(yDomain)) {
    const py = y(10 ** e).toFixed(2);
    out.push(`<line x1="${left}" x2="${width - right}" y1="${py}" y2="${py}" stroke="#dddddd"/>`,
      `<text x="${left - 8}" y="${py}" dy="4" text-anchor="end">1e${e}</text>`);
  }
  out.push(`<text x="${(left + width - right) / 2}" y="${height - 14}" text-anchor="middle">Frequency [Hz]</text>`,
    `<text transform="translate(18 ${(top + height - bottom) / 2}) rotate(-90)" text-anchor="middle">` +
      `One-sided PSD [${escape(describeSpectrum(reference).unit)}]</text>`);
  data.forEach((points, i) => {
    const color = colors[i % colors.length], dash = dashes[i % dashes.length];
    const style = `fill="none" stroke="${color}" stroke-width="1.5"${dash ? ` stroke-dasharray="${dash}"` : ""}`;
    const path = points.map(([a, b]) => `${x(a).toFixed(2)},${y(b).toFixed(2)}`).join(" ");
    const series = figure.series[i], ly = top + 18 + 18 * i;
    out.push(`<polyline data-series="${i}" points="${path}" ${style}/>`,
      `<line x1="${left + 12}" x2="${left + 42}" y1="${ly}" y2="${ly}" ${style}/>`,
      `<text x="${left + 50}" y="${ly + 4}">` +
        `${escape(`${series.label} (${describeSpectrum(series.spectrum).label})`)}</text>`);
  });
  return out.join("\n") + "\n</svg>\n";
}
