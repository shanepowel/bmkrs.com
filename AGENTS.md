# Agent guide: bmkrs.com

The bmkrs studio site (`www.bmkrs.com`): brands, digital products and practical AI. The active app is the Next.js 15 project in [`web/`](web/). The root `package.json` proxies into `web/` with `--prefix web`. `archive/` is legacy and not part of the product.

## Stack

- **App:** `web/`: Next.js 15 (App Router), React, TypeScript, Tailwind CSS 3, shadcn/ui (Radix)
- **CMS:** Sanity v3 (embedded Studio at `/studio`), project `laqqhrou`, dataset `production`. Pages fall back to bundled copy in `web/client/src/content/` when Sanity isn't configured.
- **Deploy:** Vercel project `bmkrs.com`, root directory `web/`, configured by `web/vercel.json` (installs and builds inside `web/` with its own lockfile).

## Commands

```bash
npm run install:web
npm run dev        # http://localhost:3000
npm run build
npm run seed:sanity
```

## Conventions

- UK spelling. No em dashes in copy. Plain, concrete language.
- Navigation is defined once in `web/client/src/content/nav.ts`; never hard-code menu links elsewhere.
- Use the shadcn/ui primitives in `web/client/src/components/ui/` and the bmkrs wrappers in `web/client/src/components/bmk/ui.tsx` (SpecTag, BmkCard, BmkFaq) rather than one-off markup.
- Content pages are data: add or change them in `web/client/src/content/bmk-pages-*.ts` and Sanity, not in JSX.
- Client work is anonymised (descriptions, not names). The only exceptions are Podcast Studio London and Kaizen Ed, who have agreed to be named and shown, including screenshots of their sites. Ask before naming any other client.
- Commits must use the GitHub no-reply author email `58983370+shanepowel@users.noreply.github.com`. Vercel blocks deployments for commits whose author email it cannot match to a GitHub account.

## The Bench (app.bmkrs.com)

The Bench is a separate repo, `shanepowel/bmkrs-bench`, with its own database, auth and Vercel project. This site is the design source of truth for both: the Bench mirrors the tokens in `web/app/globals.css`, the button in `web/client/src/components/ui/button.tsx` and the top navigation in `web/client/src/content/nav.ts`, and its `npm run check:design` (plus a weekly GitHub workflow) fails when they drift. If you change any of those three here, update the Bench to match in the same piece of work. Link to the Bench only through `benchUrls`; read its data only through `GET https://app.bmkrs.com/api/bench-public`.
