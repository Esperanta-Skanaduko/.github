/**
 * Formats a whole number the Esperanto way, with a no-break space between groups of three digits.
 * @param {number} value - The number to format.
 * @returns {string} For example `391 133`.
 */
export const formatNumber = (value) =>
  String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
