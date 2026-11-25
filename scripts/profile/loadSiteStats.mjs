import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fetchSiteStats } from "./fetchSiteStats.mjs";

/**
 * Returns the site statistics. The site repository is private, so a plain workflow token cannot read it:
 * when the live read succeeds the result is saved as a snapshot, and when it fails the snapshot is used.
 * @param {{ repo: string, org: string, branch: string, token?: string, snapshotPath: string, skipped: string[] }} options - Source, optional token, snapshot location and a list that receives a note when the snapshot was used.
 * @returns {Promise<Awaited<ReturnType<typeof fetchSiteStats>>>} The statistics.
 */
export const loadSiteStats = async ({ repo, org, branch, token, snapshotPath, skipped }) => {
  try {
    const live = await fetchSiteStats({ repo, org, branch, token });
    await mkdir(dirname(snapshotPath), { recursive: true });
    await writeFile(snapshotPath, `${JSON.stringify(live, null, 2)}\n`);
    return live;
  } catch (error) {
    const snapshot = JSON.parse(await readFile(snapshotPath, "utf8").catch(() => { throw error; }));
    skipped.push(`${repo} is not readable here (${error.message}); used ${snapshotPath}`);
    return snapshot;
  }
};
