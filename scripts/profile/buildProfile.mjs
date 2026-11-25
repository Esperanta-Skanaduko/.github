import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { contentHash } from "./contentHash.mjs";
import { loadSiteStats } from "./loadSiteStats.mjs";
import { fetchWikipediaStats } from "./fetchWikipediaStats.mjs";
import { renderAlphabetCard } from "./renderAlphabetCard.mjs";
import { renderBanner } from "./renderBanner.mjs";
import { renderBooksCard } from "./renderBooksCard.mjs";
import { renderCorrelativesCard } from "./renderCorrelativesCard.mjs";
import { renderGrammarCard } from "./renderGrammarCard.mjs";
import { renderLanguagesCard } from "./renderLanguagesCard.mjs";
import { renderSiteCard } from "./renderSiteCard.mjs";
import { renderTimelineCard } from "./renderTimelineCard.mjs";
import { renderWikipediaCard } from "./renderWikipediaCard.mjs";
import { stampAssetVersion } from "./stampAssetVersion.mjs";

/**
 * Generates every SVG card of the organisation profile and refreshes their cache hashes in the README.
 * The site statistics come from a private repository: they are read live when a token allows it and otherwise from the committed snapshot. Other live cards that fail keep their previous file and are reported in `failures`.
 * @param {{ assetsDir: string, readmePath: string, snapshotPath: string, repo: string, org: string, branch: string, token?: string, now?: Date }} options - Where to write, what to read and an optional token.
 * @returns {Promise<{ written: string[], failures: string[], skipped: string[] }>} The assets written, failures, and notes about sources that fell back to a snapshot.
 */
export const buildProfile = async ({ assetsDir, readmePath, snapshotPath, repo, org, branch, token, now = new Date() }) => {
  await mkdir(assetsDir, { recursive: true });
  const written = [];
  const failures = [];
  const skipped = [];
  let readme = await readFile(readmePath, "utf8");

  const save = async (name, svg) => {
    await writeFile(join(assetsDir, name), svg);
    readme = stampAssetVersion(readme, name, contentHash(svg));
    written.push(name);
  };

  await save("banner.svg", renderBanner({ tagline: "Eldona grupo por literaturo en Esperanto", translation: "A publishing group for literature in Esperanto" }));
  await save("alfabeto.svg", renderAlphabetCard());
  await save("gramatiko.svg", renderGrammarCard());
  await save("tabelvortoj.svg", renderCorrelativesCard());

  try {
    await save("vikipedio.svg", renderWikipediaCard(await fetchWikipediaStats()));
  } catch (error) {
    failures.push(`vikipedio.svg: ${error.message}`);
  }

  try {
    const site = await loadSiteStats({ repo, org, branch, token, snapshotPath, skipped });
    await save("retejo.svg", renderSiteCard(site, now));
    await save("libroj.svg", renderBooksCard(site.booksByLanguage));
    await save("lingvoj.svg", renderLanguagesCard(site.languages));
    await save("historio.svg", renderTimelineCard(new Date(site.orgCreatedAt).getUTCFullYear()));
  } catch (error) {
    failures.push(`site statistics: ${error.message}`);
  }

  await writeFile(readmePath, readme);
  return { written, failures, skipped };
};
