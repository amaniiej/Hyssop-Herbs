// Hyssop Herbs — Google Search Console direct API client (no MCP needed).
// Usage:
//   node scripts/gsc.mjs submit-sitemap
//   node scripts/gsc.mjs health                [days]
//   node scripts/gsc.mjs queries              [days] [limit]
//   node scripts/gsc.mjs page-queries <url>   [days]
//   node scripts/gsc.mjs inspect <url>
//   node scripts/gsc.mjs inspect-all          (inspects every URL in sitemap.xml)
//
// Auth: service-account JSON at GSC_KEY_FILE (default ~/.config/hyssop/gsc-service-account.json)
import { createSign } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { argv, exit } from "node:process";

const SITE = process.env.GSC_SITE ?? "https://hyssopherbs.com/";
const KEY_FILE = process.env.GSC_KEY_FILE
  ?? `${homedir()}/.config/hyssop/gsc-service-account.json`;
const API = "https://searchconsole.googleapis.com/webmasters/v3";
const SEARCH_API = "https://searchconsole.googleapis.com/webmasters/v3/sites";

// ── Auth: service-account JWT → access token ──
let cachedToken = null;
async function getToken() {
  if (cachedToken) return cachedToken;
  if (!existsSync(KEY_FILE)) {
    console.error(`Key file not found: ${KEY_FILE}`);
    console.error("Create the service-account key and save it there (see setup notes).");
    exit(1);
  }
  const key = JSON.parse(readFileSync(KEY_FILE, "utf8"));
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claims = {
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/webmasters",
    aud: key.token_uri,
    iat: now,
    exp: now + 3600,
  };
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64(header)}.${b64(claims)}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  const signature = signer.sign(key.private_key).toString("base64url");
  const jwt = `${unsigned}.${signature}`;

  const res = await fetch(key.token_uri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!res.ok) {
    console.error("Token request failed:", res.status, await res.text());
    exit(1);
  }
  const { access_token, expires_in } = await res.json();
  cachedToken = { access_token, expiresAt: Date.now() + expires_in * 1000 };
  return cachedToken;
}

async function api(path, init = {}) {
  const { access_token } = await getToken();
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      ...(init.headers ?? {}),
      Authorization: `Bearer ${access_token}`,
      "Content-Type": "application/json",
    },
  });
  const text = await res.text();
  return { ok: res.ok, status: res.status, body: text ? JSON.parse(text) : null };
}

// Search Analytics lives under the same prefix; URL-encode the site id
const encSite = encodeURIComponent(SITE);
const siteApi = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encSite}`;

// ── Commands ──
async function dateRange(days) {
  const end = new Date();
  const start = new Date(Date.now() - days * 86400000);
  const iso = (d) => d.toISOString().slice(0, 10);
  return { startDate: iso(start), endDate: iso(end) };
}

async function submitSitemap() {
  const feedUrl = encodeURIComponent("https://hyssopherbs.com/sitemap.xml");
  const r = await fetch(`${siteApi}/sitemaps/${feedUrl}`, {
    method: "PUT",
    headers: { ...(await authHeaders()) },
  });
  console.log(r.status, r.ok ? "sitemap submitted: https://hyssopherbs.com/sitemap.xml" : await r.text());
}

async function authHeaders() {
  const { access_token } = await getToken();
  return { Authorization: `Bearer ${access_token}` };
}

async function analytics(body) {
  const { access_token } = await getToken();
  const res = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encSite}/searchAnalytics/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );
  return res.json();
}

async function health(days = 28) {
  const range = await dateRange(days);
  const data = await analytics({
    ...range,
    dimensions: ["date"],
    dataState: "all",
  });
  const rows = data.rows ?? [];
  const totals = rows.reduce(
    (a, r) => ({
      clicks: a.clicks + r.clicks,
      impressions: a.impressions + r.impressions,
      ctr: 0,
      position: a.position + r.position,
      n: a.n + 1,
    }),
    { clicks: 0, impressions: 0, ctr: 0, position: 0, n: 0 }
  );
  console.log(`Last ${days} days: ${totals.clicks} clicks, ${totals.impressions} impressions, avg position ${(totals.position / (totals.n || 1)).toFixed(1)}`);
  console.log("(zero everywhere = property too new or nothing indexed yet — normal at first)");
}

async function queries(days = 28, limit = 50) {
  const range = await dateRange(days);
  const data = await analytics({ ...range, dimensions: ["query"], rowLimit: limit, dataState: "all" });
  const rows = (data.rows ?? []).sort((a, b) => b.clicks - a.clicks);
  if (!rows.length) return console.log("No query data yet.");
  console.log("QUERY | CLICKS | IMPS | POS");
  for (const r of rows) console.log(`${r.keys[0]} | ${r.clicks} | ${r.impressions} | ${r.position.toFixed(1)}`);
}

async function pageQueries(url, days = 90) {
  const range = await dateRange(days);
  const data = await analytics({
    ...range,
    dimensions: ["query"],
    dimensionFilterGroups: [{ filters: [{ dimension: "page", expression: url }] }],
    rowLimit: 50,
    dataState: "all",
  });
  const rows = data.rows ?? [];
  if (!rows.length) return console.log("No queries for this page yet.");
  for (const r of rows) console.log(`${r.keys[0]} | ${r.clicks} clicks | ${r.impressions} imps | pos ${r.position.toFixed(1)}`);
}

async function inspect(url) {
  const { access_token } = await getToken();
  const res = await fetch(
    `https://searchconsole.googleapis.com/v1/urlInspection/index:inspect`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE, languageCode: "en" }),
    }
  );
  const data = await res.json();
  if (data.error) return console.error(url, "→", data.error.message);
  const ir = data.inspectionResult?.indexStatusResult;
  console.log(`${url}\n  verdict: ${ir?.verdict} | index: ${ir?.coverageState} | crawled: ${ir?.lastCrawlTime}`);
  const issues = [
    ...(ir?.crawledAs ?? []),
    ...(ir?.googleCanonical ?? []),
    ...(ir?.userCanonical ?? []),
    ...(data.inspectionResult?.mobileUsabilityResult ? [] : []),
  ];
  if (ir?.verdict === "NEUTRAL" || ir?.verdict === "PASS") console.log("  ok");
}

async function inspectAll() {
  const xml = readFileSync("dist/sitemap.xml", "utf8");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  console.log(`Inspecting ${urls.length} URLs…`);
  for (const u of urls) {
    await inspect(u);
    await new Promise((r) => setTimeout(r, 1200)); // stay under quota
  }
}

const [cmd, a1, a2] = argv.slice(2);
switch (cmd) {
  case "submit-sitemap": await submitSitemap(); break;
  case "health": await health(Number(a1) || 28); break;
  case "queries": await queries(Number(a1) || 28, Number(a2) || 50); break;
  case "page-queries": await pageQueries(a1, Number(a2) || 90); break;
  case "inspect": await inspect(a1); break;
  case "inspect-all": await inspectAll(); break;
  default:
    console.log("Commands: submit-sitemap | health [days] | queries [days] [limit] | page-queries <url> | inspect <url> | inspect-all");
}
