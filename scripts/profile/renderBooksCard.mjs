import { FONT, PALETTE } from "./palette.mjs";
import { formatNumber } from "./formatNumber.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";

const LANGUAGE_NAMES = { eo: "Esperanto", en: "angla", cs: "ĉeĥa", de: "germana", nl: "nederlanda", fr: "franca", es: "hispana", pl: "pola", ru: "rusa" };
const COLORS = [PALETTE.green, PALETTE.blue, PALETTE.amber, PALETTE.violet, PALETTE.teal, PALETTE.red];

/**
 * Draws how many free PDF books the site hosts in each language.
 * @param {Record<string, number>} booksByLanguage - Book counts keyed by language code.
 * @returns {string} A complete SVG document.
 */
export const renderBooksCard = (booksByLanguage) => {
  const rows = Object.entries(booksByLanguage).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((sum, [, count]) => sum + count, 0);
  const largest = rows[0]?.[1] ?? 1;
  const bars = rows
    .map(([code, count], index) => {
      const y = 100 + index * 44;
      const width = Math.max(8, Math.round((count / largest) * 270));
      const color = COLORS[index % COLORS.length];
      return `<text x="22" y="${y + 17}" font-family="${FONT}" font-size="14" fill="${PALETTE.text}">${LANGUAGE_NAMES[code] ?? code}</text>
<rect x="130" y="${y}" width="${width}" height="24" rx="6" fill="${color}"/>
<text x="${138 + width}" y="${y + 17}" font-family="${FONT}" font-size="14" font-weight="700" fill="${color}">${count}</text>`;
    })
    .join("\n");
  return renderCardFrame({
    width: 540,
    height: 360,
    title: "Libroj laŭ lingvo",
    subtitle: "public/books",
    body: `<text x="22" y="86" font-family="${FONT}" font-size="13" fill="${PALETTE.muted}">${formatNumber(total)} libroj en la biblioteko</text>\n${bars}`,
  });
};
