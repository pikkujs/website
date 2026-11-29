# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: senior TypeScript developers and tech leads deciding whether Pikku is credible enough to build their apps and backend on. They judge the homepage in seconds and are sceptical of marketing and of anything that looks like a toy.

Secondary: full-stack builders who want one codebase for web, mobile and desktop apps plus MCP, AI agents, queues and workflows.

## Product Purpose

Pikku is an open-source TypeScript framework. You write functions once and ship them as a web, mobile, desktop, CLI and MCP app, on the database, auth, queue and AI you choose. The website's job is to show visitors what Pikku is and why it is different, and to get them to start (`npx pikku dev`) or read the docs.

## Positioning

One function, every way in: apps (iOS, Android, web, desktop via Tauri), HTTP, MCP, AI agents, queues, cron and workflows all reach the same typed functions, with addons and remote addons behind them and the same auth and validation everywhere. Supported by "own every piece": it is open source and swappable, so you choose the database, auth, runtime and AI and Pikku wires them. Lead with the first, support with the second.

## Operating Context

Pikku Studio renders a Pikku app as a "city" (gates for each way in, buildings for functions, districts for addons, a drone yard for the scheduler, a queue depot, a vault for secrets). This is an explanatory visual language for the product, not part of the framework API.

## Capabilities and Constraints

- Inputs: HTTP (with webhooks), MCP, SSE, WebSocket channels, CLI and triggers; apps through a generated typed client, with Tauri for desktop and mobile.
- Backend: addons, remote addons, queues, cron, workflows, AI agents, auth, secrets.
- No code samples on the homepage (the owner's decision). Every code example elsewhere on the site is a template snippet, never hand-written.
- Site rules: no Console links or pages, no X or Discord links, no GitHub star-count badge, link gate stays at zero broken links. Deleted pages are never re-linked.
- `@pikku/core` and the runtimes are MIT; some tooling is AGPL, so avoid blanket "MIT licensed" claims.

## Brand Commitments

The chameleon is the logo and mascot. The cream and serif "paper" theme (Fraunces display, Work Sans body, Caveat hand accents, platform mono) is the established identity and is kept. Small accent text uses claydeep, never clay. Pikku is its own brand; it does not borrow Studio's branding.

## Evidence on Hand

- Docs and snippets in the repo; the site's own addons catalogue and OpenAPI catalogue.
- No customer logos, testimonials or benchmark claims are confirmed for the homepage. Do not fabricate any.

## Product Principles

1. Credibility before charm: a senior developer must trust the page in the first screen.
2. Show what is different, not how to build: one function reaching every entry point.
3. Explain concepts through diagrams; no walls of copy.
4. Restraint with personality: the chameleon and paper theme stay, handwriting is an accent.
5. Never claim what the docs do not state.
