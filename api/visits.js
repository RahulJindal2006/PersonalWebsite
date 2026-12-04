// api/visits.js — Vercel Edge Function that counts visits to the site.
//
// It needs a small Redis store it can reach over HTTPS. In Vercel, install "Upstash for Redis" from the
// Marketplace (vercel.com/marketplace/upstash) and connect it to this project with no custom prefix; that sets
// UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN, or KV_REST_API_URL and KV_REST_API_TOKEN. Either pair
// works. Then redeploy.
//
// POST counts the visit and returns { count, counted }. GET returns { count } without counting.
// Every visit counts: the total goes up by one each time the page is opened or reloaded.
// Obvious bots and link-preview fetchers are not counted.
// Only the total is stored. Nothing about the visitor is kept.

export const config = { runtime: "edge" };

const KEY = "visits:total";
const START_AT = 0; // a number to add to the stored total, if you ever move the counter and want to carry an old total over
const BOTS = /bot|crawl|spider|slurp|preview|monitor|uptime|lighthouse|headless|screenshot|prerender|puppeteer|playwright|selenium|facebookexternalhit|embedly|curl|wget|python-requests/i;

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

async function redis(url, token, command) {
  const r = await fetch(url, { method: "POST", headers: { authorization: "Bearer " + token, "content-type": "application/json" }, body: JSON.stringify(command) });
  if (!r.ok) throw new Error("store " + r.status);
  return (await r.json()).result;
}

export default async function handler(req) {
  if (req.method !== "GET" && req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return json({ error: "not_configured" }, 501);
  try {
    if (req.method === "POST" && !BOTS.test(req.headers.get("user-agent") || "")) {
      return json({ count: START_AT + Number(await redis(url, token, ["INCR", KEY])), counted: true });
    }
    return json({ count: START_AT + Number((await redis(url, token, ["GET", KEY])) || 0), counted: false });
  } catch (e) {
    return json({ error: "store_unavailable" }, 502);
  }
}
