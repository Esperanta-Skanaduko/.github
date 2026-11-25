import { PALETTE } from "./palette.mjs";
import { formatNumber } from "./formatNumber.mjs";
import { renderCardFrame } from "./renderCardFrame.mjs";
import { renderTileGrid } from "./renderTileGrid.mjs";

/**
 * Draws the live statistics of the Esperanto Wikipedia.
 * @param {Awaited<ReturnType<import("./fetchWikipediaStats.mjs").fetchWikipediaStats>>} stats - The counters.
 * @returns {string} A complete SVG document.
 */
export const renderWikipediaCard = (stats) =>
  renderCardFrame({
    width: 540,
    height: 392,
    title: "Vikipedio en Esperanto",
    subtitle: "eo.wikipedia.org · viva",
    body: renderTileGrid(540, [
      { value: formatNumber(stats.articles), label: "artikoloj", color: PALETTE.green },
      { value: formatNumber(stats.edits), label: "redaktoj", color: PALETTE.blue },
      { value: formatNumber(stats.users), label: "registritaj uzantoj", color: PALETTE.amber },
      { value: formatNumber(stats.activeUsers), label: "aktivaj uzantoj", color: PALETTE.teal },
      { value: formatNumber(stats.words), label: "vortoj en artikoloj", color: PALETTE.violet },
      { value: formatNumber(stats.pages), label: "paĝoj entute", color: PALETTE.gold },
      { value: formatNumber(stats.files), label: "dosieroj", color: PALETTE.red },
      { value: formatNumber(stats.admins), label: "administrantoj", color: PALETTE.green },
    ]),
  });
