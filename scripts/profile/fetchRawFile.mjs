/**
 * Reads one file of a repository as text through the contents API, which works for private repositories when a token is given.
 * @param {{ repo: string, path: string, branch: string, token?: string }} options - Repository, file path, branch and optional token.
 * @returns {Promise<string>} The file contents.
 */
export const fetchRawFile = async ({ repo, path, branch, token }) => {
  const headers = { "User-Agent": "esperanta-skanaduko-profile", Accept: "application/vnd.github.raw+json" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`https://api.github.com/repos/${repo}/contents/${path}?ref=${branch}`, { headers });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.text();
};
