// Read-only check that a running site serves the complete sitemap.
// Usage: node scripts/test-sitemap.mjs http://localhost:3000 (default: production).
// Run it again more than an hour after a deploy: the first hourly refresh once dropped 294 URLs.
const MIN_URLS = 688;
const ORIGIN = "https://www.sweezy.world";
const REQUIRED = [`${ORIGIN}/en/guides/zurich`];

const base = (process.argv[2] || ORIGIN).replace(/\/+$/, "");
const failures = [];

try {
  const response = await fetch(`${base}/sitemap.xml`, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const xml = await response.text();
  const urls = Array.from(xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g), (match) => match[1]);
  const unique = new Set(urls);
  const duplicates = Array.from(new Set(urls.filter((url, index) => urls.indexOf(url) !== index)));

  if (urls.length < MIN_URLS) failures.push(`${urls.length} URLs, expected at least ${MIN_URLS}`);
  if (duplicates.length) failures.push(`${duplicates.length} duplicated URLs: ${duplicates.slice(0, 5).join(", ")}`);
  for (const url of REQUIRED) if (!unique.has(url)) failures.push(`missing ${url}`);
  if (!failures.length) console.log(`PASS ${base}/sitemap.xml: ${urls.length} unique URLs`);
} catch (error) {
  failures.push(error.message);
}

if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${base}/sitemap.xml: ${failure}`);
  process.exitCode = 1;
}
