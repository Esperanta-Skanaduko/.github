/**
 * Escapes text for use inside SVG text nodes and attribute values.
 * @param {unknown} value - The text to escape.
 * @returns {string} The escaped text.
 */
export const escapeXml = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
