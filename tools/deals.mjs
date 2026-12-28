// Render deterministic escaped HTML deal cards from data/deals-expansion.json into deals.html.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = path.join(REPO_DIR, "data", "deals-expansion.json");
const HTML_PATH = path.join(REPO_DIR, "deals.html");

const START_MARKER = "<!-- EXPANSION_START -->";
const END_MARKER = "<!-- EXPANSION_END -->";

const VALID_AREAS = new Set([
  "matsugasaki",
  "kitaoji",
  "ichijoji",
  "takano",
  "hyakumanben",
  "kyoto",
  "center",
  "west",
  "campus",
  "south",
  "higashiyama",
]);

const BADGE_LABELS = new Map([
  ["student", "学割"],
  ["age", "年齢割"],
  ["coupon", "アプリクーポン"],
]);

const ROOT_KEYS = ["checked", "brands", "stores"];
const BRAND_KEYS = ["label", "kind", "benefit", "conditions", "url"];
const STORE_KEYS = ["id", "brand", "name", "area", "place", "url"];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BRAND_KEY_PATTERN = /^[a-z0-9][a-z0-9_-]*$/;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const CONTROL_CHAR_PATTERN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
const USERINFO_PATTERN = /^https:\/\/[^/?#]*@/i;
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function assertExactKeys(obj, expectedKeys, context) {
  const actualKeys = Object.keys(obj);
  const expectedSet = new Set(expectedKeys);
  const missing = expectedKeys.filter((key) => !Object.hasOwn(obj, key));
  const extra = actualKeys.filter((key) => !expectedSet.has(key));
  if (missing.length > 0 || extra.length > 0) {
    const parts = [];
    if (missing.length > 0) {
      parts.push(`missing [${missing.join(", ")}]`);
    }
    if (extra.length > 0) {
      parts.push(`unexpected [${extra.join(", ")}]`);
    }
    throw new Error(`Invalid keys in ${context}: ${parts.join("; ")}.`);
  }
}

function assertNonEmptyString(value, context) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${context} must be a non-empty string.`);
  }
  if (CONTROL_CHAR_PATTERN.test(value)) {
    throw new Error(`${context} must not contain control characters.`);
  }
  return value;
}

function assertIsoDate(value, context) {
  const dateStr = assertNonEmptyString(value, context);
  const match = DATE_PATTERN.exec(dateStr);
  if (!match) {
    throw new Error(`${context} must match YYYY-MM-DD: ${dateStr}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new Error(`${context} is not a valid calendar date: ${dateStr}`);
  }
  return dateStr;
}

function validateHttpsUrl(value, context) {
  const raw = assertNonEmptyString(value, context);
  if (raw !== raw.trim()) {
    throw new Error(`${context} must not have leading or trailing whitespace.`);
  }
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`${context} must be a valid URL: ${raw}`);
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`${context} must use https protocol: ${raw}`);
  }
  if (!parsed.hostname) {
    throw new Error(`${context} must include a hostname: ${raw}`);
  }
  if (parsed.username !== "" || parsed.password !== "" || USERINFO_PATTERN.test(raw)) {
    throw new Error(`${context} must not include credentials: ${raw}`);
  }
  return parsed.href;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function findMarkers(lines, START_MARKER, END_MARKER) {
  const startIndices = [];
  const endIndices = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i] === START_MARKER) {
      startIndices.push(i);
    } else if (lines[i] === END_MARKER) {
      endIndices.push(i);
    }
  }
  if (startIndices.length === 0) {
    throw new Error(`Missing marker line in deals.html: ${START_MARKER}`);
  }
  if (endIndices.length === 0) {
    throw new Error(`Missing marker line in deals.html: ${END_MARKER}`);
  }
  if (startIndices.length > 1) {
    throw new Error(`Repeated marker line in deals.html: ${START_MARKER} (${startIndices.length} occurrences).`);
  }
  if (endIndices.length > 1) {
    throw new Error(`Repeated marker line in deals.html: ${END_MARKER} (${endIndices.length} occurrences).`);
  }
  const startIndex = startIndices[0];
  const endIndex = endIndices[0];
  if (endIndex <= startIndex) {
    throw new Error(`Markers are reversed in deals.html: ${END_MARKER} appears before ${START_MARKER}.`);
  }
  return { startIndex, endIndex };
}

function extractExistingIds(html) {
  const markup = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
  const ids = new Set();
  const idPattern = /(?<![-\w:])id\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
  let match;
  while ((match = idPattern.exec(markup)) !== null) {
    const value = match[1] ?? match[2] ?? match[3];
    if (value) {
      ids.add(value);
    }
  }
  return ids;
}

function parseExpansionData(rawText, existingIds) {
  let data;
  try {
    data = JSON.parse(rawText);
  } catch (error) {
    throw new Error(`Failed to parse data/deals-expansion.json as JSON: ${error.message}`);
  }

  if (!isPlainObject(data)) {
    throw new Error("Expansion data root must be a plain JSON object.");
  }
  assertExactKeys(data, ROOT_KEYS, "root object");

  const checked = assertIsoDate(data.checked, "checked");

  if (!isPlainObject(data.brands)) {
    throw new Error("brands must be a plain JSON object.");
  }

  const brands = new Map();
  for (const key of Object.keys(data.brands)) {
    if (FORBIDDEN_KEYS.has(key) || !BRAND_KEY_PATTERN.test(key)) {
      throw new Error(`Invalid brand key: ${key}`);
    }
    const brand = data.brands[key];
    const ctx = `brands.${key}`;
    if (!isPlainObject(brand)) {
      throw new Error(`${ctx} must be a plain JSON object.`);
    }
    assertExactKeys(brand, Object.hasOwn(brand,"chainLabel") ? [...BRAND_KEYS,"chainLabel"] : BRAND_KEYS, ctx);
    const chainLabel = Object.hasOwn(brand,"chainLabel") ? assertNonEmptyString(brand.chainLabel, ctx+".chainLabel") : null;

    const label = assertNonEmptyString(brand.label, `${ctx}.label`);
    const kind = brand.kind;
    if (typeof kind !== "string" || !BADGE_LABELS.has(kind)) {
      throw new Error(`${ctx}.kind must be "student" or "coupon".`);
    }
    const benefit = assertNonEmptyString(brand.benefit, `${ctx}.benefit`);
    const conditions = assertNonEmptyString(brand.conditions, `${ctx}.conditions`);
    const url = validateHttpsUrl(brand.url, `${ctx}.url`);

    brands.set(key, { label, kind, benefit, conditions, url, chainLabel });
  }

  if (!Array.isArray(data.stores)) {
    throw new Error("stores must be an array.");
  }

  const seenIds = new Set();
  const seenUrls = new Set();
  const stores = [];

  for (let i = 0; i < data.stores.length; i += 1) {
    const store = data.stores[i];
    const ctx = `stores[${i}]`;
    if (!isPlainObject(store)) {
      throw new Error(`${ctx} must be a plain JSON object.`);
    }
    const optional = ["checked","visibleFrom","visibleThrough"].filter(key=>Object.hasOwn(store,key));
    assertExactKeys(store, [...STORE_KEYS,...optional], ctx);

    const id = assertNonEmptyString(store.id, `${ctx}.id`);
    if (!SLUG_PATTERN.test(id)) {
      throw new Error(`${ctx}.id must be a lowercase slug matching ${SLUG_PATTERN}: ${id}`);
    }
    if (seenIds.has(id)) {
      throw new Error(`Duplicate store id: ${id}`);
    }
    if (existingIds.has(id)) {
      throw new Error(`Store id collides with an existing ID outside expansion markers: ${id}`);
    }
    seenIds.add(id);

    const brandKey = assertNonEmptyString(store.brand, `${ctx}.brand`);
    if (!brands.has(brandKey)) {
      throw new Error(`${ctx}.brand references unknown brand key: ${brandKey}`);
    }

    const name = assertNonEmptyString(store.name, `${ctx}.name`);
    const area = assertNonEmptyString(store.area, `${ctx}.area`);
    if (!VALID_AREAS.has(area)) {
      throw new Error(`${ctx}.area must be one of [${[...VALID_AREAS].join(", ")}]: ${area}`);
    }
    const place = assertNonEmptyString(store.place, `${ctx}.place`);
    const url = validateHttpsUrl(store.url, `${ctx}.url`);
    if (seenUrls.has(url)) {
      throw new Error(`Duplicate store URL: ${url}`);
    }
    seenUrls.add(url);

    const observed = Object.hasOwn(store,"checked") ? assertIsoDate(store.checked,ctx+".checked") : checked;
    const visibleThrough = Object.hasOwn(store,"visibleThrough") ? assertIsoDate(store.visibleThrough,ctx+".visibleThrough") : null;
    const visibleFrom = Object.hasOwn(store,"visibleFrom") ? assertIsoDate(store.visibleFrom,ctx+".visibleFrom") : observed;
    if ((Object.hasOwn(store,"visibleFrom") && !visibleThrough) || (visibleThrough && (!Object.hasOwn(store,"checked") || visibleFrom < observed || visibleThrough < visibleFrom))) throw new Error("Invalid bounded offer: "+id);
    stores.push({ id, brandKey, name, area, place, url, observed, visibleFrom, visibleThrough });
  }

  return { checked, brands, stores };
}

function renderCard(store, brand, checked) {
  const badge = BADGE_LABELS.get(brand.kind);
  const bound = store.visibleThrough ? " data-visible-from=\"" + store.visibleFrom + "\" data-visible-through=\"" + store.visibleThrough + "\" hidden" : "";
  return [
    `<article class="deal-card" id="${escapeHtml(store.id)}" data-area="${escapeHtml(store.area)}" data-kind="${escapeHtml(brand.kind)}"${bound}>`,
    ...(!brand.chainLabel ? [`  <h2>${escapeHtml(store.name)}</h2>`, `  <p class="deal-area">${escapeHtml(store.place)}</p>`] : []),
    `  <span class="deal-badge">${escapeHtml(badge)}</span>`,
    `  <p class="deal-benefit">${escapeHtml(brand.benefit)}</p>`,
    `  <p class="deal-conditions">${escapeHtml(brand.conditions)}</p>`,
    `  <p class="deal-checked">確認日: ${escapeHtml(store.observed)}${store.visibleThrough ? " / 掲載期限: " + store.visibleThrough + "（日本時間）" : ""}</p>`,
    ...(brand.chainLabel ? [`  <h4>${escapeHtml(store.name)}</h4>`, `  <p class="deal-area">${escapeHtml(store.place)}</p>`] : []),
    `  <div class="deal-links">`,
    `    <a href="${escapeHtml(store.url)}" target="_blank" rel="noopener noreferrer">店舗情報</a>`,
    `    <a href="${escapeHtml(brand.url)}" target="_blank" rel="noopener noreferrer">特典の案内</a>`,
    `  </div>`,
    `</article>`,
  ].join("\n");
}

function parseArgs(argv) {
  let checkOnly = false;
  for (const arg of argv) {
    if (arg === "--check") {
      checkOnly = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { checkOnly };
}

const { checkOnly } = parseArgs(process.argv.slice(2));
const rawJson = readFileSync(DATA_PATH, "utf8");
const rawHtml = readFileSync(HTML_PATH, "utf8");
const currentHtml = rawHtml.replace(/\r\n/g, "\n");
const lines = currentHtml.split("\n");
const { startIndex, endIndex } = findMarkers(lines, START_MARKER, END_MARKER);
const chain = findMarkers(lines, "<!-- CHAIN_START -->", "<!-- CHAIN_END -->");
if (chain.endIndex >= startIndex) throw new Error("Chain markers must precede expansion markers.");

const before = lines.slice(0, chain.startIndex + 1).join("\n");
const between = lines.slice(chain.endIndex, startIndex + 1).join("\n");
const after = lines.slice(endIndex).join("\n");
const existingIds = extractExistingIds(`${before}\n${between}\n${after}`);

const { checked, brands, stores } = parseExpansionData(rawJson, existingIds);
const cards = [];
const grouped = new Map();
for (const store of stores) {
  const brand = brands.get(store.brandKey);
  const card = renderCard(store, brand, checked);
  if (!brand.chainLabel) { cards.push(card); continue; }
  if (!grouped.has(store.brandKey)) {
    const group = [];
    grouped.set(store.brandKey, group);
    cards.push({ key: store.brandKey, label: brand.chainLabel, brand, group });
  }
  grouped.get(store.brandKey).push(card);
}
const sections = cards.filter(entry => typeof entry !== "string").map(entry =>
  `<section class="deal-chain" aria-labelledby="chain-${escapeHtml(entry.key)}">
<div class="deal-chain-head"><h3 id="chain-${escapeHtml(entry.key)}">${escapeHtml(entry.label)}</h3>
<p class="deal-badge">${escapeHtml(BADGE_LABELS.get(entry.brand.kind))}</p>
<p class="deal-benefit">${escapeHtml(entry.brand.benefit)}</p></div>
<p class="deal-conditions">${escapeHtml(entry.brand.conditions)}</p>
<p class="deal-checked">対象：下記の確認店舗。利用前に公式案内を確認してください。</p>

<details><summary>店舗を見る</summary>
<a class="chain-source" href="${escapeHtml(entry.brand.url)}" target="_blank" rel="noopener noreferrer">特典の公式案内</a>
<div class="deal-chain-grid">
${entry.group.join("\n")}
</div></details>
</section>`);
const chainBody = [
  '<h2 id="chain-deals-heading" class="deal-section-heading">チェーン店の特典</h2>',
  '<div id="chain-deals" class="chain-list">',
  ...sections,
  "</div>",
].join("\n") + "\n";
const body = [...cards.filter(entry => typeof entry === "string"), "</div>"].join("\n");
const nextHtml = `${before}\n${chainBody}${between}\n${body}\n${after}`.replace(/\n*$/, "\n");

const changed = Buffer.compare(Buffer.from(currentHtml, "utf8"), Buffer.from(nextHtml, "utf8")) !== 0;

if (checkOnly && changed) {
  throw new Error("deals.html is out of date. Run node tools/deals.mjs to update it.");
}
if (!checkOnly) {
  writeFileSync(HTML_PATH, nextHtml, "utf8");
}

console.log(
  checkOnly
    ? `deals.html is up to date (${stores.length} expansion cards).`
    : `Updated deals.html (${stores.length} expansion cards).`,
);
