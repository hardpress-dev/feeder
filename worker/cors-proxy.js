// Optional Cloudflare Worker: a small CORS proxy for Feeder.
// Set ALLOW (comma-separated hostnames) and ORIGIN (your site) as Worker variables.
export default {
  async fetch(req, env) {
    let t;
    try { t = new URL(new URL(req.url).searchParams.get("url")); } catch { return new Response("bad url", { status: 400 }); }
    if (!/^https?:$/.test(t.protocol)) return new Response("bad protocol", { status: 400 });
    const allow = (env.ALLOW || "").split(",").map(s => s.trim()).filter(Boolean);
    if (allow.length && !allow.includes(t.hostname)) return new Response("host not allowed", { status: 403 });
    const r = await fetch(t, { headers: { "user-agent": "feeder/0.1 (+https://hardpress.dev)" } });
    return new Response(r.body, { status: r.status, headers: {
      "access-control-allow-origin": env.ORIGIN || "*",
      "content-type": r.headers.get("content-type") || "text/xml" } });
  }
};
