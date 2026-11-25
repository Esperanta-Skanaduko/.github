import { PALETTE } from "./palette.mjs";
import { formatNumber } from "./formatNumber.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";
import { renderTileGrid } from "./renderTileGrid.mjs";

/**
 * Draws the numbers behind esperantaskanaduko.com.
 * @param {Awaited<ReturnType<import("./fetchSiteStats.mjs").fetchSiteStats>>} stats - The collected statistics.
 * @param {Date} now - The current time, used for the age of the project.
 * @returns {string} A complete SVG document.
 */
export const renderSiteCard = (stats, now) => {
  const books = Object.values(stats.booksByLanguage).reduce((sum, count) => sum + count, 0);
  const codeBytes = Object.values(stats.languages).reduce((sum, bytes) => sum + bytes, 0);
  const years = Math.floor((now - new Date(stats.orgCreatedAt)) / (365.25 * 24 * 3600 * 1000));
  return renderCardFrame({
    width: 540,
    height: 392,
    title: "La retejo en ciferoj",
    subtitle: "esperantaskanaduko.com",
    body: renderTileGrid(540, [
      { value: formatNumber(books), label: "senpagaj PDF-libroj", color: PALETTE.green },
      { value: formatNumber(Object.keys(stats.booksByLanguage).length), label: "lingvoj de la libroj", color: PALETTE.blue },
      { value: formatNumber(stats.resources), label: "kuratoritaj rimedoj", color: PALETTE.amber },
      { value: formatNumber(stats.commits), label: "komitaĵoj", color: PALETTE.teal },
      { value: `${(codeBytes / 1e6).toFixed(1).replace(".", ",")} MB`, label: "fontkodo", color: PALETTE.violet },
      { value: formatNumber(stats.contributors), label: "kontribuintoj", color: PALETTE.gold },
      { value: formatNumber(stats.stars), label: "steloj en GitHub", color: PALETTE.red },
      { value: formatNumber(years), label: "jaroj ekde 2021", color: PALETTE.green },
    ]),
  });
};
