# Break Your Own Site — Hardening Report

**Site under test:** https://rahul-portfolio-flax.vercel.app
**Stack:** Next.js 15.5.23 (App Router), React 19, TypeScript, Tailwind CSS 4
**Date:** 2026-09-04
**Performed by:** Rahul Kumar, with an AI assistant (Claude) doing code inspection, live-site fetches, and in-repo fixes. No mentor/peer hardening review has happened yet — see Section 8.

---

## 1. Testing Summary

Tests actually performed:

- Full static code inspection of every route, component, and data file.
- `npm install`, `npx tsc --noEmit`, `npm run lint`, `npm run build` run locally in a sandboxed environment.
- Live HTTP fetches of the production Vercel deployment: homepage, all 3 project detail pages, and all 3 external "Live Demo" links, plus the CoffeeBlend GitHub repo README.
- `site:` search for the production URL to check current findability.
- Manual review of every `<a target="_blank">` for `rel` attributes, every internal anchor link against actual element `id`s, and every conditional link guard (`!== "#"`).
- Review of the only real form on the site — the "Try Rahul AI" chat widget — and its server route, including how it handles a missing API key, malformed request bodies, empty input, and Gemini API failures.

Tests **not yet** performed (require manual action — see Section 7 and 9):
- Real-browser testing on an actual phone/tablet or a second desktop browser.
- Manually typing empty/garbage/rapid-fire input into the chat widget in a live browser tab.
- Lighthouse / PageSpeed Insights run (no browser automation tool available in this environment).

Confirmed by the owner since the initial audit:
- `npm install` and `npm run build` run locally with full network access — **succeeded**, no errors (see Section 6).

---

## 2. Where It Breaks

### Finding: CoffeeBlend "Live Demo" link does not show the real application
- **Reproduction:** From the CoffeeBlend project page, click "Live Demo" (`https://coffeeblend-rho.vercel.app/`).
- **Expected:** The full-stack CoffeeBlend app (auth, table booking, PayPal checkout, ordering) as described on the project page.
- **Actual:** A generic, unbranded Bootstrap "Coffee" template with lorem ipsum copy, fake testimonials, and dead `#` buttons. None of the claimed functionality is present. The CoffeeBlend GitHub repo's own "About" link points to a *different* URL (`coffeeblend-eight.vercel.app`), which currently returns a 404.
- **Severity:** High — this is a visitor-facing broken demo link on a featured project.
- **Independently verified:** Confirmed by this assistant via three separate HTTP fetches, and separately confirmed by the site owner opening the URL in a fresh incognito browser window — same generic Colorlib template both times, ruling out caching as the cause.
- **Status:** **Known limitation** (see Section 4) — no working replacement URL is currently known. Not marked as fixed.

### Finding: Project detail pages had no unique SEO metadata
- **Reproduction:** Fetch `/projects/quick-ai`, `/projects/ecommerce-platform`, `/projects/coffeeblend`.
- **Expected:** Each page has a title/description specific to that project.
- **Actual (before fix):** All three returned the exact same generic homepage title and description.
- **Severity:** Medium — hurts SEO and social-sharing for individual case studies.
- **Status:** **Fixed** (Section 3).

### Finding: No Open Graph / Twitter Card metadata anywhere
- **Reproduction:** Fetch the homepage `<head>`.
- **Expected:** `og:title`, `og:description`, `og:image`, `twitter:card`, etc.
- **Actual (before fix):** None present. Sharing the link on LinkedIn/Twitter/WhatsApp showed a blank/generic card.
- **Severity:** Medium — directly named in the assignment's "social-share preview" requirement.
- **Status:** **Fixed** (Section 3).

### Finding: `npm run lint` failed outright
- **Reproduction:** Run `npm run lint`.
- **Expected:** Lint runs and reports (or clears) warnings.
- **Actual (before fix):** Crashed immediately with `nextVitals is not iterable` — a version mismatch between the flat-config array `eslint.config.js` expected and the object shape actually exported by the installed `eslint-config-next@15.5.23`.
- **Severity:** Medium — silently broken tooling; any CI/pre-commit lint step would have been failing.
- **Status:** **Fixed** (Section 3).

### Finding: No `.gitignore` at the project root
- **Reproduction:** Inspect the project root.
- **Expected:** A `.gitignore` excluding `node_modules`, `.next`, `.env*`, etc.
- **Actual (before fix):** Missing entirely.
- **Severity:** Medium — no active leak observed, but nothing was stopping a future `.env` (containing `GEMINI_API_KEY`) from being committed.
- **Status:** **Fixed** (Section 3).

### Finding: Chat API route had no abuse/rate protection
- **Reproduction:** Read `src/app/api/chat/route.ts`.
- **Expected:** Some floor against rapid-fire or scripted submissions hitting the Gemini API on the owner's key.
- **Actual (before fix):** The UI disables the send button while a request is in flight (good), but the server route itself accepted unlimited requests from any client.
- **Severity:** Low-medium — real cost/abuse exposure for a personal API key, directly relevant to the assignment's "submit twice fast" test.
- **Status:** **Fixed** (Section 3).

### Non-findings (tested, confirmed working)
- All in-page nav anchors (`#about`, `#projects`, …) resolve to real element IDs — no dead in-page links.
- All 14 `target="_blank"` links correctly include `rel="noreferrer"`.
- The AI chat widget handles empty/whitespace input (client-side trim + disabled button), a missing `GEMINI_API_KEY` (friendly 500 message instead of a crash), Gemini API errors (friendly 502 message), and truncated/max-token responses (explicit note to the visitor) — all gracefully, with no raw stack traces exposed.
- Unknown project slugs (`/projects/anything-fake`) correctly trigger Next.js's `notFound()` — proper 404 behavior, not a crash.
- `npx tsc --noEmit` — zero TypeScript errors, before and after all fixes.
- 20 placeholder certificate entries (`"[Replace with certificate title]"`) exist in `src/data/certifications.ts` but are correctly filtered out by `verified: false` and were confirmed absent from the live homepage — dead data, not a live-site defect.
- Image assets are reasonably sized (64–128KB) and use `next/image` with proper `sizes` attributes — no obvious performance red flag in code.

---

## 3. FIX-NOW (implemented and verified)

| Problem | Fix | Verification |
|---|---|---|
| `npm run lint` crashed | Rewrote `eslint.config.js` to use `FlatCompat` from `@eslint/eslintrc`, matching the actually-installed `eslint-config-next` output shape. Added `@eslint/eslintrc` as an explicit devDependency. | `npm run lint` → `✔ No ESLint warnings or errors` |
| No `.gitignore` | Added a standard Next.js `.gitignore` (node_modules, .next, .env*, .vercel, etc.). | File present at project root |
| No OG/Twitter/canonical metadata | Added `metadataBase`, `openGraph`, `twitter`, `alternates.canonical` to `src/app/layout.tsx`, using real profile data (no fabricated copy). | Metadata object type-checks and builds |
| No social-share image | Added `src/app/opengraph-image.tsx` using Next.js's built-in `next/og` `ImageResponse` — generates a 1200×630 image at request time from the site's actual brand colors (`#f5f3ef` / `#171717` / `#c95f36`) and profile data. No external image asset needed. | Route builds and appears in the build output as `/opengraph-image` |
| Project pages shared generic metadata | Added `generateMetadata()` to `src/app/projects/[slug]/page.tsx`, producing a unique title, description, canonical URL, and OG/Twitter image per project. | Verified in build output; each of the 3 project slugs generates independently |
| No `robots.txt` / `sitemap.xml` | Added `src/app/robots.ts` and `src/app/sitemap.ts` (Next.js metadata route conventions). Sitemap includes the homepage and all 3 project pages. | Both appear in build output as generated routes |
| Chat API had no rate limiting | Added a minimal in-memory per-IP rate limit (max 3 requests / 10 seconds) to `src/app/api/chat/route.ts`, returning a friendly 429 message when exceeded. | Type-checks and builds; logic reviewed by hand (see note below) |

**Note on the rate limit:** this uses in-memory state, so it resets on every serverless cold start and isn't shared across concurrent instances — it's a meaningful floor for a personal portfolio's traffic, not a production-grade distributed rate limiter. If real abuse ever becomes a problem, upgrade to a shared store (e.g. Vercel KV / Upstash Redis).

All fixes were verified with:
```
npx tsc --noEmit    # 0 errors, before and after
npm run lint        # 0 warnings/errors, before and after
npm run build       # succeeded with all new routes; see Section 6 for the one caveat
```

---

## 4. Known Limitations

### CoffeeBlend live demo link
- **URL tested:** `https://coffeeblend-rho.vercel.app/` — this is the exact URL the portfolio's "Live Demo" button on the CoffeeBlend project page links to (`src/data/projects.ts`, `live` field).
- **What was actually observed:** The URL serves a generic, unbranded "Coffee - Free Bootstrap 4 Template by Colorlib" page — lorem ipsum copy, static placeholder prices ($5.90, $6.50, etc.), fake testimonials from "Louise Kelly," and every interactive element (Add to Cart, Book a Table, blog links, social icons) pointing to a dead `#` anchor. None of CoffeeBlend's actual functionality (auth, table booking, PayPal checkout, order tracking) is present.
- **Independently verified:** Checked by this assistant via direct HTTP fetch on three separate occasions, and separately confirmed by the site owner (Rahul) opening the same URL in a fresh incognito browser window. Both checks returned the same Colorlib template — ruling out CDN/browser caching as the explanation.
- **Why it's a limitation and not a fix-now:** The correct working deployment for the CoffeeBlend app is unknown. The CoffeeBlend GitHub repo's own README lists a different URL (`coffeeblend-eight.vercel.app`), which independently returns a 404. Neither candidate URL shows the working app, and guessing or fabricating a replacement URL would violate the "don't invent facts" rule for this audit. This needs the owner to locate or redeploy the actual CoffeeBlend build and point the Vercel project (or the portfolio's `live` field) at it.
- **Portfolio impact:** The "Live Demo" button on the CoffeeBlend project card and project detail page (`/projects/coffeeblend`) currently sends visitors to this broken/unrelated template. The GitHub repo link on the same page works correctly and shows real, documented source code, so visitors can still evaluate the project through the code.
- **Status:** Explicitly **not fixed, not claimed to be fixed**. Left in place as a documented known limitation until the owner supplies a verified working URL.

### Production build not verified end-to-end in this environment
- **Why it remained unverified here:** This assistant's sandbox has a network allowlist that does not include `fonts.googleapis.com`, so `next/font/google` could not fetch `Inter` / `Space Grotesk` in this chat, and `npm run build` failed on that step alone when run here.
- **Mitigation done in this chat:** All new code was verified to compile and generate correctly by temporarily stubbing the font imports for a single test build (then reverting), confirming the *rest* of the build pipeline — metadata, OG image, robots, sitemap, per-project pages — had no errors.
- **Confirmed by the owner (2026-09-04):** `npm install` and `npm run build` were run locally with full network access. Result: **build succeeded** — `✓ Compiled successfully`, linting and type-checking passed, 11 static pages generated, and all expected routes present (`/`, `/api/chat`, `/opengraph-image`, `/projects/quick-ai`, `/projects/ecommerce-platform`, `/projects/coffeeblend`, `/robots.txt`, `/sitemap.xml`). Some warnings appeared about multiple lockfiles and the Edge runtime (expected — `/opengraph-image` intentionally uses the Edge runtime for `next/og`) — no build errors. `npm audit fix --force` was **not** run, so no dependency versions were force-changed.
- **Status:** **Resolved.** The local build is confirmed clean; this is no longer an open item.

### Lighthouse / PageSpeed scores not run
- **Why it remains:** No browser-automation tool is available in this chat to run Lighthouse.
- **Next step:** See Section 6/9 for exact manual steps.

### Placeholder certificate entries in the data file
- **Why it remains:** `src/data/certifications.ts` contains 20 dummy entries (`"[Replace with certificate title]"`) with `verified: false`. They're correctly hidden from the live site (confirmed — only 5 real certificates render), so this isn't a live defect, just unused/dead data. Left alone since removing content wasn't asked for and doesn't affect visitors.
- **Impact:** None on the live site. Minor repo tidiness item only.

---

## 5. SEO / Metadata

Implemented in `src/app/layout.tsx` and `src/app/projects/[slug]/page.tsx`:

- **Title:** `Rahul Kumar | Backend AI Engineer` (homepage), with a per-page template (`%s | Rahul Kumar`) so project pages get unique titles like `Quick.ai — AI SAAS / GENERATIVE AI | Rahul Kumar`.
- **Description:** Built from the real profile description in `src/data/profile.ts` — no fabricated copy.
- **Canonical URL:** `https://rahul-portfolio-flax.vercel.app` (homepage), `/projects/{slug}` (project pages).
- **Open Graph:** `og:type`, `og:url`, `og:site_name`, `og:title`, `og:description`, `og:image` (see below).
- **Twitter Card:** `summary_large_image`, mirroring the OG data.
- **Social preview image:** Generated dynamically at `/opengraph-image` via `next/og`, using the site's real brand colors and headline copy — not a stock or placeholder graphic.
- **Favicon:** Already present (`src/app/favicon.ico`, `public/icon.svg`) — no change needed.
- **robots.txt:** Added, allows all crawlers, disallows `/api/`, points to the sitemap.
- **sitemap.xml:** Added, lists the homepage and all 3 project detail pages.

---

## 6. Speed Check

**Could not be run automatically** — this environment has no browser-automation tool (no Lighthouse, no headless Chrome) and no network access to Google's PageSpeed API.

**Exact manual steps for the owner:**
1. Go to https://pagespeed.web.dev/
2. Enter `https://rahul-portfolio-flax.vercel.app`
3. Run the check for both Mobile and Desktop.
4. Note the Performance / Accessibility / Best Practices / SEO scores and any flagged issues (e.g. image sizing, unused JS).
5. Paste the results back for review if further optimization is wanted — no scores are fabricated here.

What I *can* say from code review: screenshots are 64–128KB (reasonable), images use `next/image` with `fill` + explicit `sizes` (correct pattern for responsive loading), and there's no obvious unnecessary heavy dependency in `package.json`. This is not a substitute for an actual Lighthouse run.

---

## 7. Browser / Device Testing

**Actually tested:** Raw HTML/metadata was fetched and inspected via HTTP requests (not a rendered browser) for the homepage and all 3 project pages, on the production Vercel deployment.

**Not tested (requires a real browser, which this environment doesn't have):**
- Visual rendering on any real browser (Chrome, Safari, Firefox, Edge).
- Any mobile or tablet device or viewport.
- Actual interaction with the chat widget, buttons, or animations.

I am not claiming any browser/device testing beyond raw HTTP fetches. See Section 9 for what the owner needs to do manually.

---

## 8. Hardening Review

**Reviewer:** Pending
**Date:** Pending
**Review method:** Pending
**Findings:** Pending
**Must-fix items:** Pending
**Status of must-fixes:** Pending

**Pending hardening review.** No mentor or structured peer review has taken place yet. This document should be submitted alongside the "where it breaks" list for that review, per the assignment brief.

---

## 9. Manual Actions Still Required (Owner)

1. **Locate or redeploy the correct CoffeeBlend live demo build.** Independently confirmed broken/wrong (by both the assistant's fetches and the owner's own incognito check) — not yet resolved. Once a working URL exists, update the `live` field for the `coffeeblend` entry in `src/data/projects.ts`.
2. ~~Run `npm run build` locally~~ — **Done (2026-09-04).** Build succeeded with no errors; see Section 6.
3. **Run Lighthouse/PageSpeed Insights** against the live URL and record the actual scores.
4. **Manually test the chat widget** in a real browser: empty submit, garbage input, two rapid submits — confirm the new rate limit behaves as expected (a 429 message after 3 quick messages).
5. **Test on an actual phone and a second browser** you haven't used before.
6. **Preview the new social card** (after deploying) using https://www.opengraph.xyz/ or a LinkedIn/Twitter post draft, to confirm the generated OG image renders correctly in the wild.
7. **Search your own name/site** on Google after deployment and after the sitemap has had time to be crawled, to check findability improves.
8. **Get a mentor/peer hardening review** and fill in Section 8 above honestly once it happens.

---

## 10. Files Changed / Created

- `eslint.config.js` — fixed
- `.gitignore` — created
- `package.json` — added `@eslint/eslintrc` devDependency
- `src/app/layout.tsx` — added full metadata (OG/Twitter/canonical)
- `src/app/opengraph-image.tsx` — created
- `src/app/robots.ts` — created
- `src/app/sitemap.ts` — created
- `src/app/projects/[slug]/page.tsx` — added `generateMetadata`
- `src/app/api/chat/route.ts` — added rate limiting
- `docs/BREAK_YOUR_OWN_SITE.md` — this report
- `README.md` — short summary section added, linking here

No existing design, copy, sections, animations, or project content were changed.
