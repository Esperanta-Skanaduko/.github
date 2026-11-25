import { FONT, PALETTE } from "./palette.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";

const LETTERS = "a b c ĉ d e f g ĝ h ĥ i j ĵ k l m n o p r s ŝ t u ŭ v z".split(" ");
const VOWELS = new Set("aeiou");
const SPECIAL = new Set("ĉĝĥĵŝŭ");

/**
 * Draws the 28 letters of the Esperanto alphabet, colour-coded by kind.
 * @returns {string} A complete SVG document.
 */
export const renderAlphabetCard = () => {
  const tiles = LETTERS.map((letter, index) => {
    const x = 21 + (index % 14) * 76;
    const y = 72 + Math.floor(index / 14) * 94;
    const color = SPECIAL.has(letter) ? PALETTE.gold : VOWELS.has(letter) ? PALETTE.green : PALETTE.text;
    const fill = SPECIAL.has(letter) ? "#3a3210" : VOWELS.has(letter) ? "#0f3d22" : PALETTE.cardRaised;
    return `<rect x="${x}" y="${y}" width="70" height="84" rx="10" fill="${fill}" stroke="${color}" stroke-opacity="0.55"/>
<text x="${x + 35}" y="${y + 52}" font-family="${FONT}" font-size="32" font-weight="700" text-anchor="middle" fill="${color}">${letter.toUpperCase()}${letter}</text>
<text x="${x + 8}" y="${y + 17}" font-family="${FONT}" font-size="11" fill="${PALETTE.muted}">${index + 1}</text>`;
  }).join("\n");
  const key = [[PALETTE.green, "vokaloj"], [PALETTE.text, "konsonantoj"], [PALETTE.gold, "specialaj literoj: ĉ ĝ ĥ ĵ ŝ ŭ"]]
    .map(([color, text], index) => `<circle cx="${30 + index * 200}" cy="276" r="6" fill="${color}"/><text x="${44 + index * 200}" y="281" font-family="${FONT}" font-size="14" fill="${PALETTE.muted}">${text}</text>`)
    .join("\n");
  return renderCardFrame({ width: 1100, height: 300, title: "La alfabeto", subtitle: "28 literoj · unu litero, unu sono", body: `${tiles}\n${key}` });
};
