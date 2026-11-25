import { fetchJson } from "./fetchJson.mjs";
import { fetchRawFile } from "./fetchRawFile.mjs";

/**
 * Collects statistics for the esperantaskanaduko.com repository and its organisation.
 * @param {{ repo: string, org: string, branch: string, token?: string }} options - Repository as `owner/name`, organisation login, default branch and optional token.
 * @returns {Promise<{ stars: number, forks: number, commits: number, contributors: number, createdAt: string, orgCreatedAt: string, languages: Record<string, number>, booksByLanguage: Record<string, number>, resources: number }>} The collected numbers.
 */
export const fetchSiteStats = async ({ repo, org, branch, token }) => {
  const api = `https://api.github.com/repos/${repo}`;
  const [meta, languages, contributors, commitsPage, tree, orgInfo] = await Promise.all([
    fetchJson(api, { token }),
    fetchJson(`${api}/languages`, { token }),
    fetchJson(`${api}/contributors?per_page=100`, { token }),
    fetchJson(`${api}/commits?per_page=1`, { token, withHeaders: true }),
    fetchJson(`${api}/git/trees/${branch}?recursive=1`, { token }),
    fetchJson(`https://api.github.com/orgs/${org}`, { token }),
  ]);

  const lastPage = /[?&]page=(\d+)>; rel="last"/.exec(commitsPage.headers.get("link") ?? "");
  const commits = lastPage ? Number(lastPage[1]) : commitsPage.body.length;

  const booksByLanguage = {};
  for (const entry of tree.tree) {
    const book = /^public\/books\/([a-z]{2})\/[^/]+\.pdf$/.exec(entry.path);
    if (entry.type === "blob" && book) booksByLanguage[book[1]] = (booksByLanguage[book[1]] ?? 0) + 1;
  }

  const resourceFiles = tree.tree.filter((entry) => /^src\/data\/[A-Za-z]+Resources\.ts$/.test(entry.path));
  const counts = await Promise.all(
    resourceFiles.map(async (file) => {
      const text = await fetchRawFile({ repo, path: file.path, branch, token });
      return (text.match(/^\s+url:\s/gm) ?? []).length;
    }),
  );

  return {
    stars: meta.stargazers_count,
    forks: meta.forks_count,
    commits,
    contributors: contributors.length,
    createdAt: meta.created_at,
    orgCreatedAt: orgInfo.created_at,
    languages,
    booksByLanguage,
    resources: counts.reduce((sum, count) => sum + count, 0),
  };
};
