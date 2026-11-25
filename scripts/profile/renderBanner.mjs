import { FONT, PALETTE } from "./palette.mjs";
import { escapeXml } from "./escapeXml.mjs";
import { starPoints } from "./starPoints.mjs";

/**
 * Draws the profile banner: the Esperanto flag, the organisation name and its tagline.
 * @param {{ tagline: string, translation: string }} options - The Esperanto tagline and its English translation.
 * @returns {string} A complete SVG document.
 */
export const renderBanner = ({ tagline, translation }) => {
  const scattered = [[640, 40, 7], [980, 60, 5], [1120, 150, 9], [760, 235, 6], [1040, 250, 5], [560, 270, 4], [900, 130, 4]]
    .map(([x, y, r]) => `<polygon points="${starPoints(x, y, r)}" fill="#ffffff" opacity="0.22"/>`)
    .join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" width="1200" height="300" role="img" aria-labelledby="t">
<title id="t">Esperanta Skanaduko. ${escapeXml(tagline)}</title>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#007a2f"/><stop offset="1" stop-color="#03210f"/></linearGradient></defs>
<rect width="1200" height="300" rx="16" fill="url(#g)"/>
${scattered}
<rect x="60" y="60" width="270" height="180" fill="${PALETTE.flagGreen}" stroke="#ffffff" stroke-opacity="0.35"/>
<rect x="60" y="60" width="90" height="90" fill="#ffffff"/>
<polygon points="${starPoints(105, 106, 30)}" fill="${PALETTE.flagGreen}"/>
<text x="370" y="132" font-family="${FONT}" font-size="64" font-weight="800" fill="#ffffff">Esperanta Skanaduko</text>
<text x="372" y="182" font-family="${FONT}" font-size="26" fill="#d9ffe6">${escapeXml(tagline)}</text>
<text x="372" y="218" font-family="${FONT}" font-size="17" fill="#8dd9a8">${escapeXml(translation)}</text>
</svg>
`;
};
