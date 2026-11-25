import { fetchJson } from "./fetchJson.mjs";

/**
 * Reads the live statistics of the Esperanto Wikipedia (Vikipedio).
 * @returns {Promise<{ articles: number, pages: number, edits: number, users: number, activeUsers: number, admins: number, files: number, words: number }>} The counters.
 */
export const fetchWikipediaStats = async () => {
  const data = await fetchJson("https://eo.wikipedia.org/w/api.php?action=query&meta=siteinfo&siprop=statistics&format=json");
  const stats = data.query.statistics;
  return {
    articles: stats.articles,
    pages: stats.pages,
    edits: stats.edits,
    users: stats.users,
    activeUsers: stats.activeusers,
    admins: stats.admins,
    files: stats.images,
    words: stats["cirrussearch-article-words"],
  };
};
