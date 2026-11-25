import { FONT, PALETTE } from "./palette.mjs";
import { escapeXml } from "./escapeXml.mjs";

/**
 * Draws one statistic: a large coloured value over a muted label, on a raised tile.
 * @param {{ x: number, y: number, width: number, value: string, label: string, color: string }} options - Position, size, texts and value colour.
 * @returns {string} SVG markup.
 */
export const renderStatTile = ({ x, y, width, value, label, color }) => `<rect x="${x}" y="${y}" width="${width}" height="68" rx="10" fill="${PALETTE.cardRaised}"/>
<rect x="${x}" y="${y + 12}" width="3" height="44" rx="1.5" fill="${color}"/>
<text x="${x + 18}" y="${y + 37}" font-family="${FONT}" font-size="26" font-weight="800" fill="${color}">${escapeXml(value)}</text>
<text x="${x + 18}" y="${y + 57}" font-family="${FONT}" font-size="12.5" fill="${PALETTE.muted}">${escapeXml(label)}</text>`;
