import assert from "node:assert/strict";
import test from "node:test";
import { formatDate } from "./formatDate.mjs";
import { formatNumber } from "./formatNumber.mjs";
import { renderAlphabetCard } from "./renderAlphabetCard.mjs";
import { renderBooksCard } from "./renderBooksCard.mjs";
import { renderCorrelativesCard } from "./renderCorrelativesCard.mjs";
import { renderGrammarCard } from "./renderGrammarCard.mjs";
import { renderLanguagesCard } from "./renderLanguagesCard.mjs";
import { renderSiteCard } from "./renderSiteCard.mjs";
import { renderTimelineCard } from "./renderTimelineCard.mjs";
import { renderWikipediaCard } from "./renderWikipediaCard.mjs";
import { starPoints } from "./starPoints.mjs";
import { stampAssetVersion } from "./stampAssetVersion.mjs";

const SITE = { stars: 1, forks: 0, commits: 225, contributors: 2, createdAt: "2021-03-14T06:41:47Z", orgCreatedAt: "2021-03-13T03:45:22Z", languages: { TypeScript: 900, CSS: 100 }, booksByLanguage: { eo: 19, en: 7 }, resources: 91 };
const WIKI = { articles: 391133, pages: 878052, edits: 9506804, users: 264316, activeUsers: 407, admins: 12, files: 19758, words: 98065933 };

const assertSvg = (svg) => {
  assert.match(svg, /^<svg[\s\S]*<\/svg>\n?$/);
  assert.doesNotMatch(svg, /&(?!amp;|lt;|gt;|quot;)/, "unescaped ampersand");
  assert.equal((svg.match(/<text/g) ?? []).length, (svg.match(/<\/text>/g) ?? []).length);
};

test("numbers use no-break spaces and dates use Esperanto months", () => {
  assert.equal(formatNumber(391133), "391 133");
  assert.equal(formatNumber(12), "12");
  assert.equal(formatDate("2021-03-13T03:45:22Z"), "13 marto 2021");
  assert.equal(formatDate("2026-08-01T00:00:00Z"), "1 aŭgusto 2026");
});

test("a star has ten corners", () => {
  assert.equal(starPoints(0, 0, 10).split(" ").length, 10);
});

test("every card is well-formed SVG", () => {
  for (const svg of [renderAlphabetCard(), renderGrammarCard(), renderCorrelativesCard(), renderTimelineCard(2021), renderWikipediaCard(WIKI), renderSiteCard(SITE, new Date("2026-11-24")), renderBooksCard(SITE.booksByLanguage), renderLanguagesCard(SITE.languages)]) assertSvg(svg);
});

test("the alphabet has 28 tiles and six special letters", () => {
  const svg = renderAlphabetCard();
  assert.equal((svg.match(/<rect x="\d+" y="\d+" width="70"/g) ?? []).length, 28);
  for (const letter of "ĈĝĤĵŜŭ") assert.ok(svg.includes(letter) || svg.includes(letter.toLowerCase()));
});

test("the correlatives table has 9 rows of 5 words", () => {
  const svg = renderCorrelativesCard();
  for (const word of ["kio", "tiu", "ia", "ĉie", "neniam", "nenies"]) assert.ok(svg.includes(`>${word}<`), word);
  assert.equal((svg.match(/font-size="18" font-weight="600"/g) ?? []).length, 45);
});

test("the site card reports the age in whole years", () => {
  assert.ok(renderSiteCard(SITE, new Date("2026-11-24")).includes(">5<"));
  assert.ok(renderSiteCard(SITE, new Date("2024-01-01")).includes(">2<"));
});

test("stamping updates only the named asset", () => {
  const readme = "a assets/x.svg?v=00000000 b assets/y.svg?v=00000000";
  assert.equal(stampAssetVersion(readme, "x.svg", "abcdef12"), "a assets/x.svg?v=abcdef12 b assets/y.svg?v=00000000");
});
