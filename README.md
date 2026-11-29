# Feeder

An open, no-build RSS reader with optional AI-assisted search, made to teach people how feeds, agents and source screening work. Part of [hardpress.dev](https://hardpress.dev).

## What it does
- **Pulls feeds** (RSS and Atom) and shows them in one clean list.
- **Searches transparently:** a local keyword score that shows *why* each item appeared (title match, summary match, freshness, trusted domain).
- **Asks AI to rank** (optional, bring your own key). The exact prompt is shown on screen.
- **Screens items:** quick signals (https, byline, age, trusted list) plus six critical-thinking questions, and an optional "what should I verify?" prompt.
- **Teaches:** the Learn section covers what an RSS viewer is, how an agent pulls and aggregates content from your preferences, how to screen for reliability, and how to think critically and transparently about what you ingest.

## Run it
No build step. From this folder:

    python3 -m http.server 8000

Open http://localhost:8000. Edit `DEF` at the top of `app.js` to change the default feeds.

## Deploy
Push to `hardpress-dev/feeder`, then Settings > Pages > Deploy from `main` / root. With your custom domain already on the Pages site, the project is served at `https://hardpress.dev/feeder/`. Because that shares an origin with the main site, Feeder namespaces everything it stores in the browser with `feeder:`.

## Connections (CORS)
Browsers block most direct feed requests. Feeder tries a direct request first, then a proxy.
- **Default proxy:** a public third-party service (`api.allorigins.win`). It sees which feeds you read. Fine for trying it out.
- **Your own proxy:** deploy `worker/cors-proxy.js` as a Cloudflare Worker, set `ALLOW` (comma-separated feed hostnames) and `ORIGIN` (your site), then paste the worker URL plus `?url=` into Setup.

## AI
- **Anthropic:** calls the Messages API straight from the browser using your key.
- **OpenAI-compatible:** any compatible endpoint, including a local server such as Ollama (`http://localhost:11434/v1/chat/completions`, no key needed).
- Keys live in `sessionStorage` unless you tick "Remember" (then `localStorage`). They go only to the provider you choose. A key in browser storage is readable by any script on the same origin, so use a restricted, low-limit key.

## Security model
- Feed content is untrusted. It is only ever inserted with `textContent`, links must be `http(s)`, and nothing from a feed is run as HTML.
- Feed text sent to a model is wrapped in delimiters and labelled as data. This reduces, but cannot eliminate, prompt injection. The AI can only return a ranking; the app ignores any id it didn't send.
- The AI cannot browse or verify. It is told never to call a claim true or false.

## Roadmap ideas
- A scheduled GitHub Action that fetches feeds and commits a static digest (a true background "agent").
- OPML import and export.
- Duplicate detection across sources; a reading journal exported as Markdown.

## Files
    index.html  page and Learn content
    style.css   hardpress theme
    app.js      fetch, parse, rank, screen, optional AI
    worker/cors-proxy.js   optional CORS proxy

Add a `LICENSE` file of your choice before publishing.
