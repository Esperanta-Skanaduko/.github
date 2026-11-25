#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import { buildProfile } from "./profile/buildProfile.mjs";

/**
 * Command-line entry point: regenerates the profile's SVG cards and exits 1 when a live card failed,
 * so a stale statistic shows up as a red workflow run instead of being served silently.
 * @returns {Promise<void>}
 */
const main = async () => {
  const result = await buildProfile({
    assetsDir: fileURLToPath(new URL("../profile/assets", import.meta.url)),
    readmePath: fileURLToPath(new URL("../profile/README.md", import.meta.url)),
    snapshotPath: fileURLToPath(new URL("../profile/data/site-stats.json", import.meta.url)),
    repo: "Vaporjawn/esperantaskanaduko.com",
    org: "Esperanta-Skanaduko",
    branch: "main",
    token: process.env.GITHUB_TOKEN || undefined,
  });
  console.log(`Wrote ${result.written.length} assets: ${result.written.join(", ")}`);
  for (const note of result.skipped) console.log(`Note: ${note}`);
  for (const failure of result.failures) console.error(`FAILED ${failure}`);
  if (result.failures.length > 0) process.exitCode = 1;
};

await main();
