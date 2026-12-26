# After every edit: the quality runbook

**Read this before you change anything, and follow it after every change.** It is written for a
person or an AI session that has never seen this project. Nothing here needs prior context.

Site: Fenza Facade Engineering, a server-prerendered React site (Vite + React 18 + TypeScript +
Tailwind), deployed on Vercel from GitHub. Search engines and AI answer engines read the
prerendered HTML, so a change is not "done" until the *built* site is verified, not just the dev server.

---

## 1. The 60-second version

```bash
npm run check        # typecheck -> build (+ prerender) -> link/SEO audit -> browser crawl (desktop + phone)
```

- It must finish with **`PROBLEMS: none`** and **`CRAWL OK`**. Exit code 0.
- **Warnings** from the audit are not blocking, but do not add new ones (see section 8 for the
  current known baseline).
- Then do the **manual checks** (section 4) that match what you changed. Scripts cannot judge how
  something *looks*, whether copy is *true*, or whether an animation *feels* right.
- Then commit (section 9). Never commit with a failing check.

**Definition of done for any edit:** `npm run check` passes, you looked at the change at 1440px and
390px wide (and 1280px if the header changed), and the copy obeys the guardrails in section 3.

## 2. Which checks for which change

| You changed | Minimum to run |
|---|---|
| Wording only | `npm run check` + reread against the guardrails (section 3) |
| A component, layout or style | `npm run check` + look at 1440 / 390 (and 1280 for the header) |
| Anything interactive (menu, scroll story, hover, form) | all of the above + the interaction checks in 4.2 |
| An image | `npm run check` + section 4.4 |
| A new page or route | section 6 (full procedure) |
| SEO fields, schema, sitemap, `index.html`, `vercel.json` | `npm run check` + section 4.5 + after deploy section 7 |
| Dependencies, `vite.config.ts`, build scripts | `npm run check` + confirm `dist/` still has all pages + the JS size (8) |

## 3. Content guardrails (non-negotiable; these protect the company)

These are encoded in the code (see comments in `src/lib/site.ts`, `projects.ts`, `seo.ts`). Do not
weaken them.

- **Scope:** Fenza makes the building **envelope only** (curtain wall, glazing, windows and doors,
  cladding, louvers, railings, skylights, pergolas). No interiors, fit-out, MEP, PEB or civil work.
- **Projects** shown on the site are **Akhilesh Kumar Singh's own career record, not Fenza's**.
  Fenza is newly established. Any page rendering `PROJECTS` must also render `RECORD_DISCLAIMER`,
  and the JSON-LD must attach to the **Person**, never the Organization. The homepage scrolling
  strip (`ProjectRecordStrip`) is this record: never retitle it "Trusted by" or "Our clients", and
  do not add client logos (no logo files with publishing rights exist; the Hagerstone profile's
  logo wall is Hagerstone's clients, not Fenza's).
- **Locations (pan-India):** Fenza has ONE facility, in Gurugram, and takes projects across India.
  City pages (`/locations/<city>`) say so: never invent a local office, address, team, distance or
  lead time, and never give a city its own LocalBusiness markup (the schema is a Service with
  `areaServed`). Gurugram appears as the factory location, not as the company's whole market.
  City text is general design guidance about that city's buildings and climate; a city's career
  record entries come only from `projects.ts`, with the disclaimer.
- **No borrowed certifications** (Hagerstone group certificates are not Fenza's). Registrations
  and certifications are "being established".
- **No capacity, output or facility figures** (no "X tonnes/month", no "N projects delivered").
- **Specs are indicative** and confirmed per project with the facade consultant. Keep the
  `INDICATIVE_NOTE` wherever specs appear.
- **Tests and standards:** describe what a test *measures*. Never say or imply Fenza has *passed*
  one until a report in Fenza's name exists.
- **No group affiliation.** The site does not mention Hagerstone or any parent group (removed at
  the company's request, 2026-10-29). Do not add it back in copy, the footer, FAQs or schema.
- **Contact details are unconfirmed** (`src/lib/site.ts`: `*Confirmed` flags). While a flag is
  `false` the site shows "being confirmed" and must **not** render a `tel:`, `mailto:` or
  `wa.me` link. The audit fails the build if a placeholder contact link goes live.
- **No invented facts.** If you do not know a number, date, standard or claim, leave it out and
  ask. Engineering should review technical copy before launch.
- **Images are final.** No new photography is coming. Edit existing images (crop, grade, cut out);
  do not propose a photo shoot as the fix. The machine photos carry a third-party brand
  (ALLUMATIK); removing it is a company decision, not yours.

## 4. Manual checks (what the scripts cannot see)

### 4.1 Look at it
- [ ] **Desktop 1440x900:** open the page, scroll top to bottom. Nothing cut off, overlapping,
      unreadable, or visibly low quality.
- [ ] **Narrow desktop 1280 (`xl`):** matters for the header; the nav is tight here.
- [ ] **Phone 390x844:** no sideways scroll (the crawl checks the number; you check the feel),
      tap targets comfortable (44px), text readable, form inputs 16px (stops iOS zoom).
- [ ] Contrast on the dark theme: gold/cream text on ink stays readable.
- [ ] Nothing "jumpy": no layout shift as images load (images need `width`/`height`).
- Screenshot method that works here: headless Edge/Chrome over the DevTools protocol (see
  `scripts/crawl-pages.mjs` for the connection code) or DevTools' device toolbar.

### 4.2 Interactions (if you touched any)
- [ ] **Scroll stories** (`AnatomyStory`, `ManufacturingLine`): scroll **down and back up**; the
      section pins, steps change, releases, and the page continues normally after it.
- [ ] **Header "Resources" panel** (desktop): opens on hover and on keyboard focus; stays open while
      the pointer crosses the gap; closes on leaving and on **Esc** (focus returns to the chevron);
      choosing a link closes it. **Phone:** Resources opens its own full-page screen with a Back
      button; choosing a row closes the menu.
- [ ] **Keyboard only:** Tab reaches everything in a sensible order, focus is visible, no keyboard trap.
- [ ] **Reduced motion:** with the OS "reduce motion" setting on, content is still fully visible
      and usable (the code branches on `prefers-reduced-motion`).
- [ ] **Forms:** on the deployed site a test submit shows "enquiry received" and the lead appears
      in the CRM Pipeline under WEBSITE (see section 8, "Where leads go"). Locally the function
      does not run: `npm run dev` drafts an email, and `npm run preview` shows the error message.

### 4.3 Text and content
- [ ] Spelling and consistency: **British spellings** as used on the site (aluminium, colour,
      metre). Same term everywhere (e.g. "curtain wall", "structural glazing").
- [ ] Numbers agree across pages (13 system families; the glossary count is derived from data,
      do not hard-code it).
- [ ] No placeholder text (the audit catches `lorem`, `TODO`, `TBD`, `undefined`, `00000`).
- [ ] Headings read as an outline: one `h1` per page, then `h2`/`h3` in order.
- [ ] Guardrails in section 3 still hold for every sentence you added.

### 4.4 Images
- [ ] **Format and weight:** WebP; keep new images small (heroes ~150-200 KB max, cards/thumbs far
      less, spotlight/menu images ~35 KB). Resize before adding; never ship a raw camera file.
- [ ] `width`/`height` set (no layout shift); `loading="lazy"` below the fold; **never** preload
      or eager-load an image the page does not show above the fold.
- [ ] **Alt text:** meaningful images describe what is shown; decorative images use `alt=""`
      (the audit fails an `<img>` with no `alt` attribute at all).
- [ ] Cut-out images (machines) must sit cleanly on the dark page: no white halo, no leftover
      shadow slab, no jagged edge. View them on the real background, zoomed in.
- [ ] Any image referenced in `og:image`, JSON-LD or the sitemap exists (the audit checks).
- [ ] Every image you add is actually used (delete leftovers; the build ships everything in `public/`).

### 4.5 SEO and Google (technical foundation)
The audit enforces most of this; you confirm the judgement calls.
- [ ] **Title** unique, about 50-60 characters, page topic first, then the brand suffix.
- [ ] **Meta description** unique, about 120-160 characters, says what the page offers
      (Google truncates around 155-160).
- [ ] **Canonical** = the page's own clean URL (`https://fenzafacade.com/path`, no trailing slash).
- [ ] **One `h1`**; the primary topic appears in title, h1 and first paragraph naturally
      (no keyword stuffing).
- [ ] **Internal links:** every page is linked from at least one other page (the audit reports
      **ORPHAN** pages) and link text describes the target ("Facade glossary", not "click here").
- [ ] **Structured data** (JSON-LD via the `Seo` component's `schema` prop) only for things that
      are true and visible on the page: Organization, WebSite, BreadcrumbList, FAQPage (only real
      Q&A shown on the page), Product (systems), DefinedTermSet (glossary), Person (Akhilesh).
      Never mark up a claim the guardrails forbid.
- [ ] **Sitemap, `robots.txt`, `llms.txt`:** the sitemap is generated from `STATIC_ROUTES`; a new
      page must also be described in `public/llms.txt` (AI answer engines read it).
- [ ] **Social preview:** `og:image` is set and exists (pages use `public/og/*.jpg`).
- [ ] After deploy: section 7.

### 4.6 Performance (mobile first)
- [ ] The JS bundle did not balloon: compare with the baseline in section 8 (`index.js`). A jump of
      more than about 20 KB gzipped needs a reason.
- [ ] Nothing global was added to the shared `index.html` template that only one page needs
      (it once preloaded the Home hero on every page; see section 10).
- [ ] Animations use `transform`/`opacity` only (no layout-thrashing properties).
- [ ] After deploy, run **PageSpeed Insights** (mobile and desktop) on the changed pages. Targets
      to aim for: LCP <= 2.5 s, CLS <= 0.1, INP <= 200 ms; Lighthouse SEO 100, Accessibility >= 95,
      Best Practices >= 95, Performance >= 90 on mobile. **These have not been measured yet**; the
      first run sets the real baseline.

### 4.7 Accessibility
- [ ] Interactive things are real `button`/`a` elements with visible focus.
- [ ] Icon-only buttons have an `aria-label`; expandable controls use `aria-expanded`/`aria-controls`.
- [ ] Hidden UI is hidden from assistive tech and from the tab order (`visibility:hidden`, not just
      transparent).
- [ ] Decorative elements have `aria-hidden`.
- [ ] Motion respects `prefers-reduced-motion`.

### 4.8 Code
- [ ] `npm run typecheck` clean (no `any` shortcuts to silence errors).
- [ ] New code matches surrounding style (naming, comment density, Tailwind idioms).
- [ ] Data lives in `src/lib/*.ts` (systems, glossary, resources, anatomy, content), not
      hard-coded in components. Derived counts come from the data.
- [ ] No secrets, tokens or personal paths in the repo. `.env*` is git-ignored.
- [ ] Nothing depends on the machine it was written on (no absolute paths).
- [ ] Comments explain *why* for anything non-obvious (the gotchas in section 10 exist because
      someone once lost time to each one).

### 4.9 Security and privacy
- [ ] External links that open a new tab have `rel="noopener noreferrer"` (audit-checked).
- [ ] Security headers in `vercel.json` stay in place.
- [ ] Forms keep their honeypot field; do not log personal data to the console.
- [ ] The Google Maps embed on `/contact` is third-party; its "tracking prevention" console
      notices are expected and ignored by the crawl.

## 5. What the two scripts check (so you know what is covered)

`npm run audit` (`scripts/audit-links.mjs`, reads `dist/`):
every link and same-page/cross-page **#anchor** resolves the way Vercel will (`cleanUrls`);
every `src`/`srcset`/`<link>`/`url()` asset exists; every `<img>` has `alt`; canonical and `og:url`
equal the page's own URL; `og:image`/`twitter:image` exist; title, description and exactly one `h1`
present; titles and descriptions unique; JSON-LD parses and its URLs resolve; sitemap lists every
page and every image exists; `llms.txt` URLs resolve; `robots.txt` sane; no `noindex`; no duplicate
ids; `<html lang>` and viewport present; no placeholder text or placeholder contact links; no
**orphan** pages; router coverage (`STATIC_ROUTES` vs `<Route>`).

`npm run crawl` (`scripts/crawl-pages.mjs`, real headless browser, desktop 1440 **and** phone 390):
every page in the sitemap (+ the 404) loads with no JS exception, no console error/warning
(**React hydration mismatches show up here**), no HTTP >= 400, no failed request, no broken image
after scrolling the whole page, no sideways scroll, and an `h1`; then every header/footer link is
clicked (client-side navigation) and must land on the right page.

Options: `CRAWL_URL=https://fenzafacade.com npm run crawl` (a deployed site),
`CRAWL_MODES=phone npm run crawl`, `BROWSER_PATH=... npm run crawl` if Edge/Chrome are not found.

## 6. Adding a new page (full procedure)

1. **Create the page** `src/pages/Name.tsx`. Copy the structure of `Glossary.tsx` or
   `Resources.tsx`: `<Seo title description path image schema={[...]}/>` then `<PageHero .../>`
   (it renders the page's single `h1`) then sections.
2. **Register the route in both places** (nothing else enforces the pair; the audit does):
   `STATIC_ROUTES` in `src/lib/routes.ts` **and** a `<Route>` in `src/AppRoutes.tsx`.
3. **Link to it** so it is not an orphan: header/footer, related pages, or, if it is a
   knowledge/resource page (Testing, Journal, Downloads...), add **one entry** to
   `RESOURCE_ENTRIES` in `src/lib/resources.ts`. That single entry adds it to the desktop
   Resources panel, the phone Resources screen, the footer and the Resources page. If the page
   explains glossary terms, add `learnMore: { to, label }` to those terms in `src/lib/glossary.ts`
   so the glossary links back to it (the Testing page does this for the ASTM terms).
4. **`public/llms.txt`:** add a line describing it.
5. **Social image:** `image="/og/<existing>.jpg"` must exist in `public/og/`.
6. **Structured data:** at least a BreadcrumbList; add other types only where honest.
7. **Content:** obey section 3. Unique title and description (section 4.5).
8. `npm run check`, then look at it at 1440 / 390.
9. After deploy: section 7.

## 6b. Adding a Journal article

1. Copy any file in `src/lib/journal-articles/` (the file name is the URL slug) and edit it: title, a
   120-160 character `description`, `excerpt`, `teaser` (under 85 chars), `topic`, and the body blocks.
   Aim for **1,300-1,800 words** (a 6-8 minute read); the audit fails anything that reads under 6 minutes.
2. Add its photos to `src/lib/journal-images.json` (slots `<short>-hero`, `-card`, `-1`, `-2`) with real
   size, alt text, credit, source and licence (see the photo rules in section 8).
3. Import it in `src/lib/journal.ts` and add it at the TOP of `JOURNAL` (newest first). The big featured card is chosen separately (`FEATURED_SLUG`: the most important guide with a strong hero, not necessarily the newest).
   If it is the newest, update `FEATURED` in `src/lib/resources.ts` to match (the audit tells you).
4. Run `python scripts/make-journal-og.py` to make the article's 1200x630 share image (`public/og/j-<slug>.jpg`, built from its hero; the audit fails if it is missing). Add 3-5 `faq` items (real buyer questions; answers restate only what the article says). Add a line to `public/llms.txt`. Routes and the sitemap pick it up automatically.
5. Link inside the text with `{{glossary-slug|label}}` or `{{/path|label}}`; the audit checks every link.
6. `npm run check`, then read it on a phone-width screen.

## 6c. Adding a city (location page)

1. Add the light entry (slug, city, name, state, region, hero, card) to `LOCATION_INDEX` in
   `src/lib/location-index.ts`. That one entry adds it to the footer, the homepage "Across India"
   chips, the `/locations` index, the routes, the sitemap and the Organization `areaServed`.
2. Add its page text under the same slug in `CONTENT` in `src/lib/locations.ts` (the build fails
   if one is missing): an SEO title of 43 characters or less (avoid `&`, it counts as 5), a 120-160
   character description, the city's buildings and climate, 3-5 suitable systems, any real
   `record` entries from `projects.ts`, reading links and 4 FAQs. Write it for that city; do not
   copy another city and swap the name (doorway pages are penalised and ignored by AI engines).
3. Add a line to the Locations section of `public/llms.txt` and update `SERVED_SENTENCE` in
   `location-index.ts` if the city should be named in the site-wide copy.
4. `npm run check`, then read the page at 390 px.

## 6d. The facade calculators (`/calculators`)

Three envelope-only tools (facade glazing, glass weight, cladding panels), added 2026-12-03.
The idea came from another company's calculator hub; nothing was copied, and their MEP/interiors
tools were left out on purpose (scope guardrail).

- **Where things live:** `src/lib/calculator-index.ts` (light: names, blurbs, slugs; the hub, routes
  and sitemap use it), `src/lib/calculators.ts` (page copy, FAQ, limits and the pure maths),
  `src/components/FacadeCalculators.tsx` (the three tools and their drawings), `src/components/CalcUI.tsx`
  (fields, results card, method/limits/enquiry layout), `src/pages/CalculatorPage.tsx`.
- **Loaded on demand,** like the city pages: `pages/CalculatorRoute.tsx`, registered in
  `entry-server.tsx` and preloaded in `main.tsx`. Never import `lib/calculators.ts` or the tools from the
  main script (the hub imports only `calculator-index.ts`).
- **Rules:** no prices or rates; every number a result depends on is typed in or shown as an editable
  assumption with its basis; results are never gated; the working ("How it was worked out") is shown
  with the visitor's numbers; the limits list says what is left out. The enquiry form appends the inputs
  and results to the message (`EnquiryForm` `context` prop).
- **Images (supplied by the company, 2026-12-03):** `calc-*-hero.webp` (page hero, 51-112 KB),
  `calc-*-card.webp` (hub cards, 16-36 KB) and `og/calc-*.jpg` (1200x630). The hub loads only the light
  cards, never the heroes. Keep heroes at about 110 KB or less and cards at about 35 KB or less: the glazing
  photo's fine grid needed 1440 px width and WebP quality 55 to get there. The glazing source has a faint
  mark in its bottom-right corner (visible in the hero and OG image); whether to crop it is the company's call.
- The hub uses `calculators-hero.webp` (41 KB: the top of a sunlit cladding photo, cropped so the bottom is
  never downloaded; `PageHero` `focus="50% 15%"` keeps the top in view) and `og/calculators.jpg`. Also on 2026-12-03, from the
  same supplied set: Quality & Safety's hero is `quality-hero.webp` (was the borrowed `cw-hero`) and
  Leadership's is `leadership-hero-v2.webp` (103 KB, a glazed facade bay). `leadership-hero.webp` stays: Projects and a city page use it.
- **Adding a calculator:** an entry in `CALCULATOR_INDEX`, its details in `DETAILS` (calculators.ts),
  its tool in `TOOLS` (CalculatorPage.tsx), a line in `public/llms.txt`. The route and sitemap follow.
- **Needs engineering review:** glass density 2,500 kg/m³, PVB 1,070 kg/m³, the 1,220 × 2,440 mm sheet,
  the 25 mm example return, and the ECBC 2017 40% prescriptive window-to-wall reference.

## 6e. Request a facade quotation (`/facade-quotation`, internally "RFQ")

Added 2026-12-22 as the 8th Resources entry ("Request a quotation"), after market research found no
Indian or global supplier offering a free, open facade RFQ/brief builder. **Named for search:** Google
India autocomplete shows buyers type "<product> quotation" (curtain wall / glazing / ACP cladding /
aluminium window quotation), while "rfq …" searches want a downloadable "RFQ format" (wrong intent for a
send-only page) and "facade quote" returns sayings. Keep "quotation" in the title, H1 and URL; "RFQ"
appears only in the meta description and llms.txt. Rules set by the company:

- **Send-only.** The assembled RFQ is never rendered, copied, printed or downloaded; it only goes to
  Fenza (it could otherwise be reused to brief other suppliers). The page shows progress and hints only.
  `EnquiryForm` gets `sendOnly`, so it never falls back to drafting an email with the RFQ in it.
- **Nothing on the page may need checking by Fenza's design team.** Questions may ask the visitor for
  design-team details (wind load, U-value, SHGC, glass, structure), but every option, unit and hint
  comes from site data (`SYSTEMS`, `SECTORS`, `LOCATION_INDEX`, the Testing page, the glossary) or public
  industry terms. Number fields start empty and are sanity-checked only: no targets, no recommendations.
  Hints restate the Journal guide "What to send a facade manufacturer".
- **No false claims:** no turnaround times, prices or promises beyond "we review and get in touch".
- **Where things live:** `src/lib/rfq.ts` (sections, options, FAQ, `buildRfqText`), `src/pages/RfqBuilder.tsx`,
  loaded on demand through `pages/RfqRoute.tsx` (registered in `entry-server.tsx`, preloaded in `main.tsx`).
  Leads arrive in the CRM as "Fenza website · Quotation request" (`api/enquiry.ts`, checked before the city rule
  because the RFQ also sends the visitor's city) with the full RFQ in the notes.

## 6f. FAQ hub, comparison pages and the extra tools (2026-12-26)

Added after reviewing what drives reach on other facade/fit-out sites, under the same rules as the
quotation request: only content already on the site or public facts, nothing needing company approval.
- **`/faq`** shows the FAQ lists that pages already carry: `src/lib/page-faqs.ts` (Home, Testing, Sectors,
  Quality & Safety, Locations: moved there unchanged), `SYSTEMS[].faqs`, the calculators' `faq` and
  `RFQ_FAQ`. Edit an answer at its source; the hub follows. **No FAQPage markup on /faq** (Google wants one
  instance; the source pages keep theirs). Loaded on demand (`pages/FaqRoute.tsx`).
- **`/compare/<a>-vs-<b>`**: fixed comparison pages from `src/lib/compare-pairs.ts` (add a pair there; title
  43 characters or less, no "&"). The table is `components/CompareTable.tsx`, shared with `/compare-systems`.
- **Sealant quantity** and **facade unit converter** joined the calculators (`calculator-index.ts`,
  `calculators.ts`). Converter factors are derived from exact unit definitions; do not replace them with
  rounded constants.
- Note: Home's `HOME_FAQS` are in Home's FAQPage markup but not shown on Home itself (pre-existing);
  they are visible on /faq.

## 6g. Internal and external links (2026-12-26)

- **External links go only to official sources the text already names**, kept in `src/lib/references.ts`
  (ASTM E283/E331/E330, BIS and its National Building Code page, BEE, NIST SP 811; each checked to load
  and to be the right page). They open in a new tab with `rel="noopener noreferrer"`. Do not link
  suppliers, competitors or anything that reads as an endorsement. Re-check the URLs now and then:
  standards bodies move pages.
- Journal guides list "Standards mentioned in this guide" automatically when their text names one of
  `STANDARD_REFS`, and "Tools for this topic" from `toolsFor()` (their `systems` + slug words). Add a tool
  or a standard there once, and every matching guide links to it.
- System pages show up to 6 Journal guides (`SHOWN` in `scripts/make-system-guides.mjs`).
- Search value comes from links with descriptive text between related pages, not from hashtags (Google
  ignores them) or from renaming slugs (that resets pages Google already knows).

## 7. After deploying (Vercel builds from the GitHub `main` branch)

- [ ] Vercel build finished green; open the deployment and click through.
- [ ] `CRAWL_URL=https://fenzafacade.com npm run crawl` is clean.
- [ ] `https://fenzafacade.com/sitemap.xml`, `/robots.txt`, `/llms.txt` load.
- [ ] `www.` redirects to the bare domain; an unknown URL returns the friendly 404 **with status 404**.
- [ ] **Google Search Console:** the property is verified, the sitemap is submitted, and new
      pages are inspected with "Request indexing". **Bing Webmaster Tools** likewise.
- [ ] **Rich Results Test** on pages with structured data (FAQ, Product, DefinedTermSet).
- [ ] **PageSpeed Insights**, mobile and desktop, for Home and the changed pages (targets in 4.6).
- [ ] Share links (WhatsApp/LinkedIn) show the right title, description and image.
- [ ] Real contact details, a working form endpoint and confirmed registrations are in
      (section 8) before any public promotion.

**About ranking:** a checklist can guarantee the *technical foundation*, not a position. Ranking
also depends on useful content (glossary, testing page, journal), real links from other sites,
a verified Google Business Profile (then fill `sameAs` in `organizationSchema` in
`src/lib/seo.ts`, and only with profiles that are actually live), and time. Do not keyword-stuff,
buy links, or publish claims the company cannot back.

## 8. Known state and baselines (update this when it changes)

**Baselines (2026-12-03):** main `index.js` 168 KB gzip by the audit's measure (it had drifted from
159 to about 167 before the calculators; they add about 1 KB), plus `CalculatorPage.js` 11 KB gzip that ONLY
`/calculators/<tool>` pages download. Pages now include `/calculators` and three calculator pages.

**Baselines (2026-10-07):** 73 pages + 404 (74 prerendered): 13 systems, 65 glossary terms, the Testing
page, a Journal of 28 articles (6-8 min reads, about 37,000 words), and 18 city pages plus the
`/locations` index. Scripts: the main `dist/assets/index.js` **159 KB gzip** (the audit fails above
175 KB gzip), plus `JournalPages.js` 99 KB gzip that ONLY Journal pages download and
`Location.js` 19 KB gzip that ONLY city pages download; CSS 49 KB / 9 KB gzip.
Heaviest image 384 KB (j-e331-hero). Audit: 0 problems; the warnings are the meta-description lengths below.
Earlier baselines: 25 pages / 154 KB gzip (before the Journal), 24 pages /
151 KB gzip (2026-09-30).

**Open warnings (SEO copy, not broken):** 27 as of 2026-10-07, all pre-existing pages (the new
city pages, articles, Home, About and Contact are within limits). Originally 23 of the 24 pages had meta descriptions of about
195-312 characters (aim for 120-160; Google truncates around 155-160) and 6 titles run 72-79
characters (aim for about 60): Leadership, Projects, and the Cladding, Louvers, Rain-Screen and
Spider Glazing system pages. System pages reuse a long `summary` as the description. Trim when
the copy is next reviewed; do not add new long ones.

**Open items before launch:**
- Email and phone are confirmed and live; WhatsApp and the precise factory address are still
  unconfirmed (`src/lib/site.ts`, `*Confirmed` flags).
- **City pages (2026-10-07)** say Fenza takes projects in Delhi, Gurugram, Noida, Chandigarh,
  Ludhiana/Punjab, Ahmedabad/Gujarat, Pune and Bengaluru (the director's list), plus Faridabad,
  Ghaziabad, Sonipat/Panipat, Amritsar, Shimla/Himachal, Dehradun/Haridwar, Jaipur,
  Bhiwadi/Neemrana, Lucknow and Agra (added on request). The company should confirm all of them. Their climate
  and building notes need engineering review like the Journal.
- **Off-site AEO work (not code):** Google Business Profile for the Gurugram facility, Bing Places,
  LinkedIn company page, IndiaMART/JustDial listings with identical name, phone and address; then
  add the live profile URLs to `sameAs` in `organizationSchema`. Submit the sitemap in Google
  Search Console and Bing Webmaster Tools (ChatGPT search draws on Bing).
- **Where leads go (2026-11-19).** Both forms (enquiry form on Home, Contact, system and city
  pages; catalogue download on Resources) post to `/api/enquiry`, the serverless function in
  `api/enquiry.ts`. It sends each lead to two places at once:
  1. **The sales CRM**: `hagerstone-marketing-erp` (repo `Ai983/hagerstone-marketing-erp`),
     intake `app/api/webhook/website-leads/route.ts`. The lead lands in Pipeline > **WEBSITE** >
     New Lead with service line `facade_glazing` and a source like "Fenza website · Unitised
     Curtain Wall page" or "Fenza website · Catalogue download", plus UTM tags, the city (city
     pages), the landing page and the referring site in the notes. A repeat phone/email is added
     to the existing lead's timeline instead of making a new card. Admins and the sales head get
     an in-ERP notification. Needs `ERP_WEBHOOK_SECRET` in this Vercel project, equal to the ERP
     project's `WEBHOOK_SECRET`; without it the CRM step fails (logged) and only step 2 happens.
  2. **The n8n copy**: webhook `https://primary-production-72e3f.up.railway.app/webhook/fenza-enquiry`
     (workflow "Fenza - Website Enquiry Pipeline"): data table "Fenza Enquiries", an email to
     sales@hagerstone.com and the acknowledgement email to the enquirer.
  3. **A WhatsApp alert to the Sales Head (Manpreet, 918882910969)**, after the CRM step, sent
     from the company WhatsApp line (gateway `wa-gateway-production-26c1.up.railway.app`, account
     `hagerstone-biz`). Same layout as the Hagerstone website-lead alert from the n8n workflow
     "Website Leads -> Hub CRM": "New Fenza Website Lead" (or "Repeat Fenza Website Enquiry"),
     name, phone, email, city, system, source, time, message, a wa.me link and the CRM card link.
     Needs `WA_GATEWAY_KEY` (the same `x-maytapi-key` that workflow uses); `WA_ALERT_TO`
     (comma-separated, digits with country code) changes who gets it. An alert failure is logged
     and never fails the enquiry.
  The visitor sees success if step 1 or 2 worked; if both fail they see the error message.
  Failures are in Vercel > fenza-facade-website > Logs (search "[enquiry]"). The old
  `VITE_ENQUIRY_ENDPOINT` variable is no longer read.
- **Google Analytics (2026-12-26).** GA4 property `G-DLEPVZ7X4H` in its own account "Fenza Facade
  Engineering" (login ai@hagerstone.com, separate from the Hagerstone account), loaded through the Google
  tag container `GTM-WHH995KC` from `index.html`, **on fenzafacade.com only** (localhost dev, preview and
  the crawl never load it). Enhanced measurement counts page changes in this single-page app. Forms send
  the GA4 event `generate_lead` (`form_name`: enquiry / quotation_request / calculator / catalogue) only
  after a real send, via `src/lib/analytics.ts`; never send personal data through it. Mark
  `generate_lead` as a Key event in GA Admin. The tag's "user-provided data collection" (auto-detects
  emails/phones in forms) is a company decision; see the privacy note if it stays on.
- Company registrations (CIN, GSTIN, PAN) show "to be added".
- Engineering review of technical copy (glossary definitions, anatomy captions, machine captions,
  and the **Testing page** at `/testing`: test descriptions, order and the `STANDARDS_TABLE`).
- **Journal photos are real Unsplash photos** (44 photos + 15 card crops, all in `public/images/j-*.webp`,
  mapped to their Unsplash pages in `docs/journal-photos.md`). No credit is required. To host one elsewhere
  (e.g. Supabase storage) set `"url"` on its slot in `src/lib/journal-images.json`; the local `file` stays as
  the fallback and the audit still checks it. Cards are 720x480 crops of each hero. Social-share (`og:`)
  images for the articles still reuse /og/*.jpg; make one per article from its banner.
- **Journal copy needs engineering review** (about 37,000 words under Fenza's name, credited to the
  company, not to a person). Do not credit Akhilesh or anyone else without their approval.
- Machine photos show the ALLUMATIK logo (decision pending); `01-cut` has a thin dark cut-out edge.
- `cw-1.webp` is only 900 px; `cw-1-hd.webp` is a resized, lightly sharpened copy used for the
  zoomed sections. Do not zoom that photo further.
- PageSpeed/Lighthouse has never been run against the live site.
- `dist/server` (about 18 MB of server-render output) is published with the site; harmless but
  unnecessary. Could be deleted at the end of `prerender.js`.

## 9. Git hygiene

- Commit small, meaningful changes with a clear message (what and why). Run
  `git status` first; commit only what you intended.
- Never commit `node_modules/`, `dist/`, `.env*`, secrets, large source PDFs. (`.gitignore` covers these.)
- Do **not** force-push. If a push is rejected, `git fetch`, look at `git log origin/main`,
  and integrate; never overwrite the remote.
- Do not skip hooks or checks. If `npm run check` fails, fix the cause.

## 10. Gotchas that already cost time (read once)

- **Framer Motion `useTransform` on `opacity` driven by scroll** hands the value to a native scroll
  timeline that mis-resolves inside a pinned (`position: sticky`) layout; the element ended up
  stuck at opacity 0. Drive opacity from state/classes; scroll-linked **transforms** are fine.
- **Overlays on a transformed image leave a 1 px seam** during transitions. Fade image edges with
  a CSS `mask-image` on the image itself, not with gradient divs on top.
- **`display:none` images still download on phones**, even with `loading="lazy"`. Gate rendering
  in JS (see how `ResourcesMenu` checks `min-width: 1280px` before arming its image).
- **`index.html` is the template for every page.** Never put a page-specific `<link>`, preload or
  meta there; use `react-helmet-async` inside that page.
- **A route needs two registrations** (`routes.ts` + `AppRoutes.tsx`), else it prerenders the 404
  content to that URL and still reports success. The audit catches it.
- **Hydration:** the first client render must equal the server render. Do not read `window`,
  `matchMedia` or `innerWidth` during render; do it in an effect after mount. That is why scroll
  stories start on step 0 and reduced-motion is read into a ref after mount.
- **Tailwind cannot see class names built at runtime** (`` `lg:${x}` ``). Write whole class strings.
- **Fixed header is 74 px:** sticky elements use `top-[74px]`; jump targets use `scroll-mt-*`.
- **`#hash` navigation:** `ScrollToTop` scrolls to the target after render and after `load`
  (Lenis clamps to 0 on first paint); do not bypass it.
- **Vercel uses `cleanUrls`:** link to `/glossary`, not `/glossary.html`.
- **The image files `mc_crimp.webp` / `mc_mill.webp` have each other's names on disk**; the site
  uses the correct `machine-*.webp` cut-outs. The `mc_*` files are the untouched originals.
- **Journal topic pages and glossary tooltips.** `/journal/topic/<slug>` pages come from `TOPICS` in `lib/journal.ts` (copy in `TOPIC_COPY`; add copy when you add a topic). `GlossLink` shows a definition card on hover/focus, and on touch the first tap opens it, the second goes to the glossary. The card is client-only, so the HTML is a plain link.
- **Invisible mobile menu bug (fixed 2026-10).** The closed phone menu in `Navbar.tsx` used `visibility: visible` on its inner screens, which overrides the parent's `invisible` and let hidden links catch taps. Keep the closed overlay `pointer-events-none` and its screens tied to `open`.
- **System pages show Journal guides from a generated file.** `src/lib/system-guides.ts` is written by `scripts/make-system-guides.mjs` (`npm run build` runs it first; the audit fails if it is stale). It copies title, topic and card photo for the 3 most specific articles per system, using each article's `systems` field, so system pages never import the Journal. Do not edit it by hand.
- **The Journal must stay OUT of the main script.** `lib/journal.ts`, `journal-articles/*` and
  `journal-images.json` hold ~20,000 words; the pages load on demand through `pages/JournalRoute.tsx`
  (the prerender registers them eagerly, `main.tsx` preloads them before hydrating a /journal URL).
  Never import them from anything the main bundle uses (Navbar, Footer, resources.ts, App...), or every
  page gets 50 KB gzip heavier. That is why `FEATURED` in resources.ts is written out by hand; the audit
  verifies it matches the first article and enforces the 175 KB gzip budget on the main script.
- **The city page text must stay OUT of the main script too.** `lib/locations.ts` (the full
  text) loads on demand through `pages/LocationRoute.tsx`, exactly like the Journal; everything
  else imports the light `lib/location-index.ts`. Importing `locations.ts` from the Footer, Home,
  `seo.ts` or `routes.ts` once added 13 KB gzip to every page.
- **Windows Application Control blocked SWC's native binary** on the dev machine, so the build uses
  `@vitejs/plugin-react` (Babel). Do not switch back to `@vitejs/plugin-react-swc` without testing.

## 11. Environment

- Node **22+** (the crawl uses the global `WebSocket`); developed on Node 24 / npm 11.
- `npm install`, then `npm run dev` (http://localhost:8080). `npm run preview` serves the build.
- The crawl needs Edge or Chrome installed (found automatically, or set `BROWSER_PATH`).
- Vercel builds with `npm run build` and serves `dist/`.
