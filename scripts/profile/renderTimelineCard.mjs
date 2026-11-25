import { FONT, PALETTE } from "./palette.mjs";
import { escapeXml } from "./escapeXml.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";

/**
 * Draws the history of Esperanto from Zamenhof's birth to this organisation.
 * @param {number} organisationYear - Year the organisation was created on GitHub.
 * @returns {string} A complete SVG document.
 */
export const renderTimelineCard = (organisationYear) => {
  const events = [
    { year: "1859", color: PALETTE.blue, lines: ["Naskiĝas L. L. Zamenhof", "en Białystok"] },
    { year: "1887", color: PALETTE.green, lines: ["Unua Libro", "la lingvo aperas"] },
    { year: "1905", color: PALETTE.amber, lines: ["Unua Universala Kongreso", "Boulogne-sur-Mer · 688 homoj"] },
    { year: "1908", color: PALETTE.violet, lines: ["Fondiĝas UEA", "Universala Esperanto-Asocio"] },
    { year: String(organisationYear), color: PALETTE.gold, lines: ["Esperanta Skanaduko", "fondiĝas en GitHub"] },
  ];
  const marks = events
    .map((event, index) => {
      const x = 110 + index * 220;
      return `<circle cx="${x}" cy="118" r="9" fill="${event.color}"/>
<text x="${x}" y="92" font-family="${FONT}" font-size="30" font-weight="800" text-anchor="middle" fill="${event.color}">${event.year}</text>
<text x="${x}" y="158" font-family="${FONT}" font-size="15" font-weight="600" text-anchor="middle" fill="${PALETTE.text}">${escapeXml(event.lines[0])}</text>
<text x="${x}" y="180" font-family="${FONT}" font-size="13" text-anchor="middle" fill="${PALETTE.muted}">${escapeXml(event.lines[1])}</text>`;
    })
    .join("\n");
  return renderCardFrame({
    width: 1100,
    height: 220,
    title: "Historio",
    subtitle: "de Zamenhof ĝis hodiaŭ",
    body: `<line x1="110" y1="118" x2="990" y2="118" stroke="${PALETTE.border}" stroke-width="3"/>\n${marks}`,
  });
};
