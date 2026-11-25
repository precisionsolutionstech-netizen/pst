# precisionsolutionstech.com

Static marketing/SEO site for Precision Solutions Tech: developer APIs (RapidAPI) and n8n
workflow templates (Gumroad + n8n creator marketplace). Built with [Astro](https://astro.build),
zero backend, pure HTML output.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serve the built dist/ locally
npm run indexnow   # notify Bing/IndexNow of URL changes (after deploy)
```

## Content model

| Data | Source | Regenerate with |
|---|---|---|
| `src/data/apis.json` (20 APIs) | Legacy GitHub Pages repo `~/apps/apis/api-catalog` | `node scripts/extract-apis.mjs` |
| `src/data/workflows.json` (9 workflows) | n8n repo `~/apps/n8n/templates/*/SUBMISSION.txt` | `node scripts/extract-workflows.mjs` |
| `src/content/articles/*.md` (app articles) | Written here; drawings in `public/blog/`, share images in `public/og/` | none |
| `src/data/catalog.ts` (every app in a store: links, platforms, prices) | Mac rows read `apps.json`; phone rows checked by hand against the stores | none |
| `src/data/blog.json` (6 developer posts + Medium links) | Legacy `~/apps/apis/api-catalog/blog` | `node scripts/extract-blog.mjs` |

Both JSON files are committed, so the site builds standalone (CI never needs the other repos).
To add a product, add an entry to the JSON (or re-run the script) — the page, sitemap entry,
and index cards are generated automatically.

Pages live in `src/pages/`; the shared layout (nav, footer, meta, Open Graph, JSON-LD) is
`src/layouts/Base.astro`; design system is `src/styles/global.css`.

## SEO notes

- Every page sets a unique `<title>`, meta description, and `rel=canonical` on
  `https://precisionsolutionstech.com`.
- JSON-LD: `Organization` + `WebSite` site-wide; `BreadcrumbList` everywhere;
  `TechArticle`/`FAQPage`/`SoftwareApplication` on API pages; `Product` with `Offer` on paid
  workflow pages.
- `sitemap-index.xml` is generated at build time by `@astrojs/sitemap`; `public/robots.txt`
  references it. Every URL carries a per-page `<lastmod>` from
  `src/data/page-lastmod.json`, regenerated with `npm run gen:lastmod` and committed.
  Run it after publishing or materially rewriting pages — a stale map is better than
  a blanket build date, which is the thing that teaches Google to ignore `lastmod`.
  It deliberately does not run during `npm run build`: CI clones are shallow, so the
  git history it reads would collapse every page onto the build date.
- [IndexNow](https://www.bing.com/indexnow/getstarted) notifies Bing (and other
  participating engines) when URLs are added or updated. The key file lives at
  `public/7d2bed5630ab4c21adbf32797b64a578.txt` (served from the site root). After
  deploying changed pages, run `npm run indexnow` (homepage + sitemap index by
  default), pass specific URLs / paths, or submit every page from the live
  sitemap with `npm run indexnow -- --sitemap`. Prefer submitting only URLs that
  changed; use `--sitemap` for a one-time full push.
- The legacy GitHub Pages catalog and blog pages carry `rel=canonical` pointing at this
  domain so existing rankings transfer, plus a meta refresh / JS redirect per page
  (GitHub Pages cannot emit true HTTP 301/302). Re-apply with
  `node scripts/canonicalize-old-site.mjs` after editing `~/apps/apis/api-catalog`.

## Deploy (Cloudflare Pages)

One-time setup, done in the Cloudflare dashboard:

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Build settings: framework preset **Astro**, build command `npm run build`,
   output directory `dist`. Deploy.
4. **Custom domains** tab → add `precisionsolutionstech.com` (and `www.precisionsolutionstech.com`).
5. At your domain registrar, either:
   - move DNS to Cloudflare (recommended — the dashboard walks you through nameservers), or
   - add the CNAME records Cloudflare shows you.
6. HTTPS is automatic. Every `git push` to `main` redeploys.

After the domain is live, in Google Search Console:

1. Add `precisionsolutionstech.com` as a domain property (DNS TXT verification).
2. Submit `https://precisionsolutionstech.com/sitemap-index.xml`.
3. On the old GitHub Pages property, use **Change of Address** to point at the new domain.
