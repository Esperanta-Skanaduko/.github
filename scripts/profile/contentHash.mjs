import { createHash } from "node:crypto";

/**
 * Short content hash used to bust GitHub's image cache when an asset changes.
 * @param {string} text - The asset's contents.
 * @returns {string} Eight hex characters.
 */
export const contentHash = (text) => createHash("sha256").update(text).digest("hex").slice(0, 8);
