/**
 * Fetches and parses JSON, failing loudly so a broken source shows up as a red workflow run.
 * @param {string} url - The address to read.
 * @param {{ token?: string, withHeaders?: boolean }} [options] - Optional GitHub token; `withHeaders` also returns the response headers.
 * @returns {Promise<any>} The parsed body, or `{ body, headers }` when `withHeaders` is set.
 */
export const fetchJson = async (url, options = {}) => {
  const headers = { "User-Agent": "esperanta-skanaduko-profile", Accept: "application/vnd.github+json" };
  if (options.token && url.startsWith("https://api.github.com/")) headers.Authorization = `Bearer ${options.token}`;
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const body = await response.json();
  return options.withHeaders ? { body, headers: response.headers } : body;
};
