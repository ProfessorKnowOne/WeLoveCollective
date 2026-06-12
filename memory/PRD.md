# NewWaysToday — The Hundredth Monkey
A free, sharable digital edition of Ken Keyes Jr.'s 1981 anti-nuclear classic, plus an activist landing page + email signup funnel.

## Original problem statement
> "Could you make this a website?" — User uploaded the full text of *The Hundredth Monkey* by Ken Keyes, Jr. (Vision Books, 1981. Not copyrighted — author explicitly asked for reproduction.)

## User-stated choices
- Scope: **landing page + full readable book inside**
- Vibe: **Activist / bold**
- Extras: **Dark mode toggle · Table of Contents · Share buttons · Images**
- Backend: **Sign-up funnel** (email capture)
- Brand: **NewWaysToday**
- Contact: **ProfessorKnowOne@gmail.com**

## Architecture
- **Frontend**: React 19 + React Router 7 + Framer Motion + Tailwind. Custom design system in `/app/frontend/src/index.css` (Antonio + Fraunces + EB Garamond, bone & ink palette, atomic-yellow / international-orange accents, brutalist hard edges, grain overlay).
- **Backend**: FastAPI on `/api/*`. Routes: `POST /api/signup` (idempotent on email), `GET /api/signups`, `GET /api/signups/count`.
- **DB**: MongoDB collection `signups` (id, name, email-lowercased, why, created_at).
- **Content**: 30 chapters in `/app/frontend/src/bookData.json` — complete book. Block types: `verse`, `prose`, `quote`, `footnote`, `emphasis`, `dotchart`. 8 chapters carry `image` + `imageCaption` fields.
- **Socials**: centralised in `/app/frontend/src/socials.js` — YouTube `@newways-today`, Facebook profile `61587251771353`, X `@NewWaysToday`, email `ProfessorKnowOne@gmail.com`. Consumed by Footer ("Follow" column) and Home ("Follow the signal").
- **Images**: 3 AI-generated activist posters (Gemini Nano Banana via EMERGENT_LLM_KEY, one-off script) self-hosted at `/app/frontend/public/images/` (monkey-poster, unity-hands, nuclear-monster); 5 stock photos from Wikimedia Commons (Castle Bravo 1954, Earthrise 1968, anti-nuclear Wall St demo 1982, Japanese macaque, candlelight vigil) + Unsplash (nuclear-winter frost).

## Personas
- **The curious reader** — finds the site, reads the parable, shares it.
- **The activist subscriber** — joins NewWaysToday to receive dispatches.
- **The reproducer** — uses the Share / Pass-it-on buttons (book license: "reproduce in whole or in part").

## Implemented features (Jan 2026)
- Hero with massive Antonio type + crowd-photo background + dual CTA (Read / Join).
- Marquee strip ("This book is not copyrighted. Reproduce it…").
- Three-pillar intro cards (A Phenomenon · A Movement · A Practice).
- Parable scrollytelling section with sticky macaque image and Framer Motion staggered text reveals.
- Full-bleed warning divider quoting Keyes ("Nuclear war can end the way we live…").
- Sign-up funnel form (name, email, why) — idempotent backend, success/failure feedback.
- Reader page `/read`: 30-chapter TOC sidebar with IntersectionObserver scroll-spy + active state, smooth-scroll anchors, prose vs verse rendering, drop-caps on prose blocks, end-of-book CTA with embedded signup + share.
- Share bar: X / Facebook / Email / Copy-Link (with clipboard fallback for sandboxed iframes). Telegram removed per user request (June 2026).
- Dark mode toggle (yellow accent in dark, orange in light) with localStorage persistence.
- Activist footer with ProfessorKnowOne@gmail.com mailto link.
- All interactive elements have `data-testid` attributes.

## Implemented features (June 2026 — full book + socials + images)
- **Complete book**: user uploaded the full PDF; remaining ~80% of the text was extracted, cleaned (PDF artifacts, transcription typos), structured into 15 NEW chapters (If You Survive the Blast → The Marbles Aren't Worth It) and merged with the existing 15. The truncated "Nuclear War Is Bad for Animals" chapter was repaired.
- **New reader block types**: styled `quote` (Fraunces italic, orange rule), `footnote` (32 of them, asterisk-marked), `emphasis` (all-caps display callouts), and a CSS-only `dotchart` recreating the book's famous WWII-firepower-vs-today's-arsenal dot diagram.
- **Chapter images** (8): historically authentic public-domain photos (Castle Bravo, Earthrise, 1982 Wall St anti-nuclear march by Bernard Gotfryd) + 3 AI-generated screenprint-style posters matching the site palette.
- **Social links**: YouTube / Facebook / X / email in footer "Follow" column + Home "Follow the signal" row; monkey poster on the Home signup section.

## QA
- Backend pytest 8/8 PASS (`/app/backend/tests/backend_test.py`).
- Frontend Playwright suite: all critical flows green; signup idempotency confirmed; TOC scrollspy (30 chapters) confirmed; all 8 chapter images load (naturalWidth > 0); deep-links work; dark-mode confirmed; no Telegram button.
- See `/app/test_reports/iteration_1.json`, `iteration_2.json`, `iteration_3.json` (post-refactor regression, 100%).

## Code structure (refactored June 2026 per code review)
- Pages (`src/Home.jsx`, `src/Reader.jsx`) are thin compositions; shared shells (`NavBar`, `Footer`, `ShareBar`, `SignupForm`) stay at `src/` root.
- Sub-components live in `src/components/{home,reader,nav,footer,share,signup}/`; reader scroll-spy + hash-scroll extracted to `src/components/reader/hooks.js`.
- Animation configs are module-level constants; list keys are stable (content-derived); `FOLLOW_SOCIALS` precomputed in `socials.js`; clipboard fallback in `src/lib/clipboard.js`.
- `theme.js` localStorage stores only the non-sensitive "light"/"dark" preference (documented inline); context value memoized (useMemo/useCallback). `components/ui/use-toast.js` is untouched shadcn boilerplate.
- Signup logic lives in `components/signup/useSignup.js` hook; `Field`/`SignupFeedback` pass explicit HTML attributes only (no DOM prop spreading); HomeHero/ParableSection split into local sub-components with precomputed transitions.
- Unused shadcn toast scaffolding deleted (`src/hooks/use-toast.js`, `ui/toaster.jsx`, `ui/toast.jsx`) — `sonner` remains the toast solution if ever needed. Intentional lint omissions are documented with inline NOTE comments in `theme.js` and `components/reader/hooks.js`.

## Prioritized backlog
- **P1** — Email integration (Resend / SendGrid) so signups also send a welcome email from ProfessorKnowOne@gmail.com.
- **P1** — Live sign-up counter for social proof ("You're the 247th monkey to join") using `GET /api/signups/count`.
- **P2** — Admin signup viewer at `/admin` (currently only via raw `/api/signups`).
- **P2** — OG/Twitter share preview images (use the AI monkey poster).
- **P2** — Printable PDF / EPUB export of the book.
- **P3** — Self-host the remaining external stock images (the book asks to be reproduced/archived).
- **P3** — Reading progress indicator + bookmark.

## Notes
- The book is now COMPLETE (30 chapters, verified against the uploaded PDF transcription).
- EMERGENT_LLM_KEY lives in `/app/backend/.env`; used only by the one-off poster-generation script (`/tmp/gen_images.py`), not at runtime.
- No authentication. No payments. Pure activist publishing.
