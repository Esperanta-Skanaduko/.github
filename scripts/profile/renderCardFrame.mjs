import { FONT, PALETTE } from "./palette.mjs";
import { escapeXml } from "./escapeXml.mjs";
import { starPoints } from "./starPoints.mjs";

/**
 * Wraps card content in the shared frame: rounded dark-green card, green star, title and source line.
 * @param {{ width: number, height: number, title: string, subtitle: string, body: string }} options - Card size, headings and the SVG markup to place inside.
 * @returns {string} A complete SVG document.
 */
export const renderCardFrame = ({ width, height, title, subtitle, body }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="t">
<title id="t">${escapeXml(title)}</title>
<rect width="${width}" height="${height}" rx="14" fill="${PALETTE.ground}"/>
<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="14" fill="${PALETTE.card}" stroke="${PALETTE.border}"/>
<polygon points="${starPoints(30, 29, 11)}" fill="${PALETTE.green}"/>
<text x="52" y="36" font-family="${FONT}" font-size="18" font-weight="700" fill="${PALETTE.text}">${escapeXml(title)}</text>
<text x="${width - 22}" y="35" font-family="${FONT}" font-size="12" text-anchor="end" fill="${PALETTE.muted}">${escapeXml(subtitle)}</text>
<line x1="22" y1="54" x2="${width - 22}" y2="54" stroke="${PALETTE.border}"/>
${body}
</svg>
`;
