# DivorceWalk (`divorcewalk.com`) — Production Deployment Runbook

Follow these exact steps when you are ready to move **`divorcewalk.com`** from local preview to live production on **Cloudflare + Hostinger + Umami + Brevo + GSC**.

---

## Step 1: Pre-Launch Legal & Content Gate (Before Making Public)
- [ ] **Named NJ Attorney Review:** Have a licensed NJ family law attorney review the core NJ guides and update `src/components/ReviewBanner.astro` and `src/pages/about/index.astro` with their name, NJ Bar credentials, and review date.
- [ ] **Clean Out Sample Directory Data:** Replace `[Sample Listing]` placeholders in `src/data/nj/attorneys.ts` with verified NJ Judiciary entries (or empty array `[]` so only County Bar LRS & LSNJ display), set `IS_DIRECTORY_PREVIEW_MODE = false`, and verify:
  ```bash
  PRODUCTION_LAUNCH=true npm run build
  ```
  *(Must pass with 0 sample listings found!)*

---

## Step 2: Hostinger -> Cloudflare DNS Cutover
1. **Harden Hostinger:** Confirm 2FA, WHOIS privacy, Domain Transfer Lock, and Auto-Renew are enabled on `divorcewalk.com`.
2. **Inventory Existing DNS:** Screenshot/export all existing DNS records in Hostinger (especially any `MX`, `TXT`, `SPF`, `DKIM`, or email records).
3. **Add `divorcewalk.com` to Cloudflare (Free):** Cloudflare scans existing records — verify every mail/verification record matches your Hostinger inventory.
4. **Update Nameservers at Hostinger:** In Hostinger hPanel -> Domains -> `divorcewalk.com` -> DNS / Nameservers -> paste the two Cloudflare nameservers. *(Hostinger keeps billing/renewal; Cloudflare manages DNS, SSL, CDN, and security.)*

---

## Step 3: Deploy from GitHub to Cloudflare Pages / Workers
1. In Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Connect to Git** -> select **`cocaine2000/divorcewallk`** (`main` branch).
2. Configure build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version env var:** `NODE_VERSION=22`
3. Deploy first to the preview `*.pages.dev` URL and verify all routes, `/sitemap-index.xml`, `/rss.xml`, and `/404.html`.
4. Attach custom domains:
   - Primary: `divorcewalk.com`
   - Add a **Cloudflare Redirect Rule** redirecting `www.divorcewalk.com/*` -> `https://divorcewalk.com/${1}` (`301 Permanent`, preserving path).
5. Practice **1 rollback** in Cloudflare Deployments so you know how to revert instantly if needed.

---

## Step 4: Connect Umami Cloud (Cookie-Free Analytics)
1. Create a free **Umami Cloud** account (`cloud.umami.is`) -> Add website `divorcewalk.com`.
2. Copy the **Website ID** and add it in Cloudflare Pages -> Settings -> Environment Variables:
   - `PUBLIC_UMAMI_WEBSITE_ID=<your-umami-id>`
3. Trigger a redeploy. Verify aggregate pageviews and custom events (`official_form_click`, `court_office_click`, `legal_aid_click`, `attorney_contact_click`, `checklist_direct_open`) appear with zero cookies dropped.

---

## Step 5: Connect Brevo Newsletter (`news.divorcewalk.com`)
1. In **Brevo**:
   - Add and authenticate sending subdomain **`news.divorcewalk.com`** by adding Brevo's **SPF, DKIM, and DMARC (`p=quarantine`)** DNS records in Cloudflare.
   - Disable **individual open tracking** in Brevo campaign settings.
   - Verify **RFC 8058 One-Click Unsubscribe** headers and add a valid business P.O. Box postal address.
   - Create an NJ Subscribers list (`BREVO_LIST_ID`) and a Double Opt-In confirmation template (`BREVO_DOI_TEMPLATE_ID`).
2. Add these Secrets in Cloudflare Pages -> Settings -> Environment Variables:
   - `BREVO_API_KEY`
   - `BREVO_LIST_ID`
   - `BREVO_DOI_TEMPLATE_ID`
   - `BREVO_DOI_REDIRECT_URL=https://divorcewalk.com/nj/divorce/?confirmed=1`
3. Register `news.divorcewalk.com` in **Google Postmaster Tools** and test a full signup -> confirmation -> checklist -> unsubscribe flow using a test inbox.

---

## Step 6: Search Indexing & Uptime Monitoring
- [ ] Verify `divorcewalk.com` Domain Property in **Google Search Console** (via Cloudflare TXT record) and submit `https://divorcewalk.com/sitemap-index.xml`.
- [ ] Import site into **Bing Webmaster Tools** and submit `https://divorcewalk.com/sitemap-index.xml`.
- [ ] Add `https://divorcewalk.com` to **UptimeRobot** (Free tier) for downtime alerts.
- [ ] Confirm the GitHub Action `.github/workflows/link-check.yml` runs cleanly to catch broken `njcourts.gov` URLs weekly.
