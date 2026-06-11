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
- **Content**: 15 chapters in `/app/frontend/src/bookData.json` (extracted + reformatted from the uploaded .doc with verse/prose block classification).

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
- Reader page `/read`: 15-chapter TOC sidebar with IntersectionObserver scroll-spy + active state, smooth-scroll anchors, prose vs verse rendering, drop-caps on prose blocks, end-of-book CTA with embedded signup + share.
- Share bar: X / Facebook / Email / Telegram / Copy-Link (with clipboard fallback for sandboxed iframes).
- Dark mode toggle (yellow accent in dark, orange in light) with localStorage persistence.
- Activist footer with ProfessorKnowOne@gmail.com mailto link.
- All interactive elements have `data-testid` attributes.

## QA
- Backend pytest 8/8 PASS (`/app/backend/tests/backend_test.py`).
- Frontend Playwright suite: all critical flows green; signup idempotency confirmed; TOC scrollspy confirmed; dark-mode persistence confirmed.
- See `/app/test_reports/iteration_1.json`.

## Prioritized backlog
- **P1** — Email integration (Resend / SendGrid) so signups also send a welcome email from ProfessorKnowOne@gmail.com.
- **P1** — Surface the rest of the book (only ~pp.1–34 were included in the uploaded .doc; the full text is freely available — could be added as additional chapters).
- **P2** — Admin signup viewer at `/admin` (currently only via raw `/api/signups`).
- **P2** — OG/Twitter share preview images.
- **P2** — Printable PDF / EPUB export of the book.
- **P3** — Visitor counter ("Be the 100th monkey to read this page today").
- **P3** — Reading progress indicator + bookmark.

## Notes
- The uploaded `.doc` file is truncated mid-chapter ("Nuclear War is Bad for Animals" cuts off at "nitrogen oxides are gene…"). All available content is published; remaining chapters can be added when source is provided.
- No authentication. No payments. Pure activist publishing.
