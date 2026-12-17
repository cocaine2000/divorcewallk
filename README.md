# DivorceWalk (`divorcewalk.com`) — Complete New Jersey Local Preview (All 21 Counties)

Static, source-linked New Jersey divorce & family law navigator built with **Astro + Tailwind CSS + Self-Hosted Fonts (`@fontsource`)**, designed for **Cloudflare Workers Static Assets / Pages**, **Umami Cloud** (cookie-free analytics), and **Brevo** (discreet double-opt-in newsletter).

## Local Development & Production Build

```bash
npm install
npm run dev      # Local dev server at http://localhost:4321
npm run build    # Static build + production sample-listing guard check
npm run preview  # Serve production dist/ build locally
```

### Pre-Launch Production Guard
Before deploying LIVE to `divorcewalk.com`, replace all preview sample listings in `src/data/nj/attorneys.ts` with verified NJ Judiciary entries, set `IS_DIRECTORY_PREVIEW_MODE = false`, and run:

```bash
PRODUCTION_LAUNCH=true npm run build
```

This fails the build if any `[Sample Listing]` placeholder remains in `dist/`.

## Complete New Jersey Routes Built
- `/` — Homepage & Stage Router
- `/nj/` — New Jersey State Hub
- `/nj/divorce/` — Statewide NJ Divorce Navigator (Residency, Grounds, Fees, Deadlines, FAQs)
- `/nj/divorce/forms/` — Official NJ CN Forms (`CN 10486`, `CN 10482`, `CN 10888/10889`, `CN 11208`, `CN 11112`) & JEDS Hub
- `/nj/divorce/respond/` — Served Divorce Papers in NJ (35-Day Response Guide)
- `/nj/divorce/custody/` — 2026 NJ Child Custody Law Changes (`P.L. 2025, c. 316` / `N.J.S.A. 9:2-4`)
- `/nj/divorce/cost/` — Cost of Divorce in NJ & Fee Waivers
- `/nj/divorce/uncontested/` — Uncontested Divorce Step by Step (MSA)
- `/nj/divorce/serving-spouse/` — Serving Your Spouse (`R. 4:4` & `R. 5:4-1`)
- `/nj/divorce/alimony/` — Alimony & Spousal Support (`N.J.S.A. 2A:34-23`)
- `/nj/divorce/child-support/` — NJ Child Support Guidelines (`R. 5:6A` / Appendix IX)
- `/nj/divorce/property/` — Equitable Distribution (`N.J.S.A. 2A:34-23.1`)
- `/nj/divorce/domestic-violence/` — Domestic Violence & Restraining Orders (`N.J.S.A. 2C:25-17`)
- `/nj/divorce/glossary/` — Plain-English NJ Divorce Glossary
- `/nj/counties/` — Searchable Index of All 21 New Jersey Counties (15 Vicinages)
- `/nj/counties/<county>/divorce/` — Dedicated Court & Filing Hubs for All 21 NJ Counties
- `/nj/attorneys/` & `/nj/counties/<county>/divorce-lawyers/` — Legal Aid, County Bar Referrals & Directory Framework (`noindex` while preview samples are active)
- `/about/`, `/contact/`, `/editorial-policy/`, `/privacy/`, `/terms/`, `/attorney-advertising/`, `/404.html`
- `/nj-divorce-prep-checklist.html` — Printable/Downloadable NJ Prep Checklist
- `/blog/` & `/blog/<slug>/` — SEO Blog Content Collection + 3 NJ Launch Articles
- `/rss.xml` — RSS Feed (`@astrojs/rss`)
- `functions/api/newsletter.ts` — Cloudflare Pages Function for Brevo Double Opt-In (`POST /api/newsletter`)
- `DEPLOYMENT-CHECKLIST.md` — Step-by-Step Hostinger -> Cloudflare -> Umami -> Brevo -> GSC Launch Runbook
- `/llms.txt`, `/robots.txt`, `/sitemap-index.xml`, `/favicon.svg`, `/og-default.svg`
