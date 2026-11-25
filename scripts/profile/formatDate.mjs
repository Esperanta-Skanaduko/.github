const MONTHS = ["januaro", "februaro", "marto", "aprilo", "majo", "junio", "julio", "aŭgusto", "septembro", "oktobro", "novembro", "decembro"];

/**
 * Formats an ISO date with the Esperanto month name.
 * @param {string} iso - A date such as `2021-03-13T03:45:22Z`.
 * @returns {string} For example `13 marto 2021`.
 */
export const formatDate = (iso) => {
  const date = new Date(iso);
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};
