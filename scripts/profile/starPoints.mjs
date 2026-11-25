/**
 * Computes the corner points of a five-pointed star, the Verda Stelo of the Esperanto flag.
 * @param {number} cx - Centre x.
 * @param {number} cy - Centre y.
 * @param {number} radius - Distance from the centre to a tip.
 * @returns {string} A value for an SVG `points` attribute.
 */
export const starPoints = (cx, cy, radius) => {
  const points = [];
  for (let index = 0; index < 10; index += 1) {
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    const length = index % 2 === 0 ? radius : radius * 0.382;
    points.push(`${(cx + length * Math.cos(angle)).toFixed(2)},${(cy + length * Math.sin(angle)).toFixed(2)}`);
  }
  return points.join(" ");
};
