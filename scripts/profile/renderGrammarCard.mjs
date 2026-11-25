import { FONT, PALETTE } from "./palette.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";

const PANELS = [
  { title: "Vortospecoj", color: PALETTE.green, rows: [["-o", "substantivo", "noun", "libro"], ["-a", "adjektivo", "adjective", "bela"], ["-e", "adverbo", "adverb", "rapide"], ["-i", "infinitivo", "infinitive", "lerni"]] },
  { title: "Nombro kaj kazo", color: PALETTE.blue, rows: [["-j", "pluralo", "plural", "libroj"], ["-n", "akuzativo", "object, direction", "libron"]] },
  { title: "Verbaj tempoj", color: PALETTE.amber, rows: [["-as", "prezenco", "present", "mi lernas"], ["-is", "pasinteco", "past", "mi lernis"], ["-os", "estonteco", "future", "mi lernos"], ["-us", "kondiĉo", "conditional", "mi lernus"], ["-u", "volitivo", "imperative", "lernu!"]] },
  { title: "Afiksoj", color: PALETTE.violet, rows: [["mal-", "malo", "opposite", "malbona"], ["-ej-", "loko", "place", "lernejo"], ["-ist-", "okupo", "profession", "instruisto"], ["-in-", "ino", "female", "patrino"], ["-ul-", "persono", "person with", "belulo"], ["-ebl-", "ebleco", "can be done", "legebla"]] },
];

/**
 * Draws the endings and affixes that drive Esperanto word building.
 * @returns {string} A complete SVG document.
 */
export const renderGrammarCard = () => {
  const panels = PANELS.map((panel, index) => {
    const x = 22 + index * 264;
    const rows = panel.rows
      .map(([ending, name, gloss, example], rowIndex) => {
        const y = 118 + rowIndex * 46;
        return `<text x="${x + 14}" y="${y + 6}" font-family="${FONT}" font-size="20" font-weight="800" fill="${panel.color}">${ending}</text>
<text x="${x + 78}" y="${y}" font-family="${FONT}" font-size="14" fill="${PALETTE.text}">${name}</text>
<text x="${x + 78}" y="${y + 17}" font-family="${FONT}" font-size="11.5" fill="${PALETTE.muted}">${gloss}</text>
<text x="${x + 244}" y="${y + 6}" font-family="${FONT}" font-size="13" font-style="italic" text-anchor="end" fill="${panel.color}">${example}</text>`;
      })
      .join("\n");
    return `<rect x="${x}" y="68" width="252" height="${60 + 46 * 6 - 30}" rx="12" fill="${PALETTE.cardRaised}" fill-opacity="0.55" stroke="${panel.color}" stroke-opacity="0.45"/>
<text x="${x + 14}" y="92" font-family="${FONT}" font-size="14" font-weight="800" letter-spacing="0.6" fill="${panel.color}">${panel.title.toUpperCase()}</text>
${rows}`;
  }).join("\n");
  return renderCardFrame({ width: 1100, height: 390, title: "Gramatiko en unu rigardo", subtitle: "finaĵoj kaj afiksoj", body: panels });
};
