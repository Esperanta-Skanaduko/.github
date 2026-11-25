import { FONT, PALETTE } from "./palette.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";

const COLORS = { TypeScript: "#3178c6", JavaScript: "#f1e05a", HTML: "#e34c26", CSS: "#a26bff", Python: "#4b8bbe", Shell: "#89e051", PowerShell: "#2d6bd6" };

/**
 * Draws the source-code languages of the site as one stacked bar plus a legend.
 * @param {Record<string, number>} languages - Bytes of code keyed by language, as the GitHub API reports them.
 * @returns {string} A complete SVG document.
 */
export const renderLanguagesCard = (languages) => {
  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  let cursor = 22;
  const stack = entries
    .map(([name, bytes]) => {
      const width = ((bytes / total) * 496).toFixed(2);
      const piece = `<rect x="${cursor.toFixed(2)}" y="76" width="${width}" height="16" fill="${COLORS[name] ?? PALETTE.muted}"/>`;
      cursor += Number(width);
      return piece;
    })
    .join("\n");
  const legend = entries
    .map(([name, bytes], index) => {
      const y = 126 + index * 34;
      const percent = ((bytes / total) * 100).toFixed(1).replace(".", ",");
      return `<circle cx="32" cy="${y - 5}" r="6" fill="${COLORS[name] ?? PALETTE.muted}"/>
<text x="50" y="${y}" font-family="${FONT}" font-size="15" fill="${PALETTE.text}">${name}</text>
<text x="518" y="${y}" font-family="${FONT}" font-size="15" font-weight="700" text-anchor="end" fill="${PALETTE.muted}">${percent}%</text>`;
    })
    .join("\n");
  return renderCardFrame({
    width: 540,
    height: 360,
    title: "Lingvoj de la kodo",
    subtitle: "laŭ bajtoj",
    body: `<clipPath id="r"><rect x="22" y="76" width="496" height="16" rx="8"/></clipPath><g clip-path="url(#r)">${stack}</g>\n${legend}`,
  });
};
