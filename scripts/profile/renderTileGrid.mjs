import { renderStatTile } from "./renderStatTile.mjs";

/**
 * Lays statistic tiles out in two columns below the card header.
 * @param {number} width - Card width.
 * @param {{ value: string, label: string, color: string }[]} tiles - The tiles in reading order.
 * @returns {string} SVG markup.
 */
export const renderTileGrid = (width, tiles) => {
  const gap = 12;
  const tileWidth = (width - 44 - gap) / 2;
  return tiles
    .map((tile, index) =>
      renderStatTile({ ...tile, width: tileWidth, x: 22 + (index % 2) * (tileWidth + gap), y: 70 + Math.floor(index / 2) * (68 + gap) }),
    )
    .join("\n");
};
