/**
 * Rewrites the `?v=` cache-busting hash of one asset reference inside the README.
 * @param {string} readme - The README text.
 * @param {string} assetName - The asset file name, for example `retejo.svg`.
 * @param {string} hash - The new hash.
 * @returns {string} The README with the reference updated.
 */
export const stampAssetVersion = (readme, assetName, hash) =>
  readme.replace(new RegExp(`(assets/${assetName.replace(".", "\\.")}\\?v=)[0-9a-f]{8}`, "g"), `$1${hash}`);
