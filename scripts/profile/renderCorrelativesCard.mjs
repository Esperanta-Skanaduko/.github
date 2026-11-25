import { FONT, PALETTE } from "./palette.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";

const COLUMNS = [
  { head: "ki-", note: "demanda", color: PALETTE.blue },
  { head: "ti-", note: "monstra", color: PALETTE.amber },
  { head: "i-", note: "nedifina", color: PALETTE.violet },
  { head: "ĉi-", note: "tuta", color: PALETTE.teal },
  { head: "neni-", note: "nea", color: PALETTE.red },
];
const ROWS = [
  ["-o", "aĵo", "thing", ["kio", "tio", "io", "ĉio", "nenio"]],
  ["-u", "individuo", "one of several", ["kiu", "tiu", "iu", "ĉiu", "neniu"]],
  ["-a", "eco", "kind, quality", ["kia", "tia", "ia", "ĉia", "nenia"]],
  ["-e", "loko", "place", ["kie", "tie", "ie", "ĉie", "nenie"]],
  ["-am", "tempo", "time", ["kiam", "tiam", "iam", "ĉiam", "neniam"]],
  ["-el", "maniero", "manner", ["kiel", "tiel", "iel", "ĉiel", "neniel"]],
  ["-al", "kialo", "reason", ["kial", "tial", "ial", "ĉial", "nenial"]],
  ["-om", "kvanto", "amount", ["kiom", "tiom", "iom", "ĉiom", "neniom"]],
  ["-es", "posedo", "possession", ["kies", "ties", "ies", "ĉies", "nenies"]],
];

/**
 * Draws the table of correlatives (tabelvortoj), colour-coded by column.
 * @returns {string} A complete SVG document.
 */
export const renderCorrelativesCard = () => {
  const heads = COLUMNS.map((column, index) => {
    const x = 300 + index * 156;
    return `<rect x="${x}" y="68" width="148" height="40" rx="8" fill="${column.color}" fill-opacity="0.18" stroke="${column.color}" stroke-opacity="0.7"/>
<text x="${x + 74}" y="94" font-family="${FONT}" font-size="17" font-weight="800" text-anchor="middle" fill="${column.color}">${column.head} <tspan font-size="12" font-weight="400" fill="${PALETTE.muted}">${column.note}</tspan></text>`;
  }).join("\n");
  const rows = ROWS.map(([ending, name, gloss, words], rowIndex) => {
    const y = 120 + rowIndex * 36;
    const stripe = rowIndex % 2 === 0 ? `<rect x="22" y="${y - 4}" width="1056" height="34" rx="6" fill="${PALETTE.cardRaised}" fill-opacity="0.6"/>` : "";
    const cells = words
      .map((word, index) => `<text x="${374 + index * 156}" y="${y + 19}" font-family="${FONT}" font-size="18" font-weight="600" text-anchor="middle" fill="${COLUMNS[index].color}">${word}</text>`)
      .join("\n");
    return `${stripe}
<text x="36" y="${y + 19}" font-family="${FONT}" font-size="18" font-weight="800" fill="${PALETTE.green}">${ending}</text>
<text x="92" y="${y + 19}" font-family="${FONT}" font-size="15" fill="${PALETTE.text}">${name}</text>
<text x="200" y="${y + 19}" font-family="${FONT}" font-size="12" fill="${PALETTE.muted}">${gloss}</text>
${cells}`;
  }).join("\n");
  return renderCardFrame({ width: 1100, height: 460, title: "Tabelvortoj", subtitle: "9 × 5 = 45 vortoj", body: `${heads}\n${rows}` });
};
