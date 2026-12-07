# Rollingcards — Employer-Validated Experience Audit & Skills Reference

> **Target Lens:** Forward Deployed Engineer (FDE) Internships & High-Ownership Product/Full-Stack SWE Internships  
> **Primary Method:** `/experience-perspective-auditor` (raw substance & hiring-manager perspective—no fabricated metrics, no polished resume prose) + `/tech-resume-optimizer` & `/resume-section-builder` (verified skills inventory & resume section architecture)  
> **Evidence Base:** Direct audit of all 5 production repositories (`Rollingcards`, `StupidDebates`, `FreeRapper`, `Icebreakers`, `SoRRY-Mom`) + founder intake interview.

---

## Part 1: Experience Data Brief (`/experience-perspective-auditor`)

### Role / Project & Target Lens
- **Entity:** Rollingcards (`www.rollingcards.ca`) — 2-person independent Montreal board & card game studio co-founded by Alexander (sole technical founder / computer engineering) and Érika (co-founder owning art, branding boards, SVGs, game rules, copy, and marketing).
- **Scope Owned:** Sole engineer responsible for translating non-technical game rules, visual brand boards, and B2B/B2C event operations into 5 deployed web applications (main studio storefront + custom ticketing/check-in platform + 4 live web-playable games on `*.rollingcards.ca` subdomains).
- **Calibration:** Forward Deployed Engineer (FDE) Internship. FDE hiring managers filter for engineers who can sit with non-technical stakeholders, turn messy real-world requirements into working production systems fast, survive real-world failures when users behave unexpectedly, and exercise judgment over AI-generated code.

---

### 1. The Messy Problem (Ambiguity & Problem Framing)
- **Studio & Brand Reality:** Starting **digital-first** from Érika’s written game rules and hand-crafted visual brand boards (Charte Graphique)—with physical card print runs planned only *after* live event playtesting—Rollingcards needed to ship playable web versions of its games and a bilingual (`fr-CA` / `en`) Montreal storefront/event platform so the studio could playtest with real groups, pitch bars/venues for recurring weekday game nights, and sell/scan event tickets immediately if a venue booking landed. *(Physical production has not been reached yet, as public playtest events have not started.)*
- **Two Unusual Product Constraints:**
  1. **Tactile-to-Physical Fidelity:** Every web game had to feel and behave like a real physical card game on a tabletop—not a generic SaaS/web dashboard—because the long-term product goal is physical print runs.
  2. **"AI-Free Brand" Aesthetic Constraint:** Because Rollingcards positions itself around human-made art and design, the apps could not look like generic "AI slop" UI. AI was strictly limited to technical execution/glue, while all brand colors, iconography, avatars, and card art came from Érika’s branding boards and SVGs.
- **Operational Gap:** Before building the custom ticketing stack, the studio had no unified way to publish bilingual Montreal events, collect CAD payments, handle refunds/capacity limits, deliver branded tickets, and check attendees in at the door with a phone camera—without handing platform fees and branding control to third-party ticketing tools.

---

### 2. Decisions & Tradeoffs Owned (Engineering Judgment)

#### Product & Scope Prioritization
- **Deliberately Cut *Dealbreakers* to Make Revenue Infrastructure Ready First:** Deprioritized building a 5th game (*Dealbreakers*) that both founders wanted to try in order to finish and real-money-test the event ticketing + Stripe checkout pipeline. Rationale: venue event offers can arrive unpredictably, and the company needed working payment and door-check-in infrastructure ready before adding another game.
- **Build vs. Buy (Custom Ticketing & Email vs. Eventbrite/SaaS Form Tools):** Chose to build custom Stripe Checkout + Supabase Postgres ticketing, PDF/QR generation, mobile door scanning, and Zoho SMTP contact/ticket delivery instead of Eventbrite/Luma or turnkey form providers.
  - *Tradeoffs accepted:* Owned webhook reliability, idempotency, tax/refund edge cases, and SMTP rate limits in exchange for $0 platform markup, full bilingual/brand customization, keeping the entire stack inside one repository/context for fast AI-assisted maintenance, and deliberate full-stack learning.

#### Architecture & Per-Product Tech Selection (Right-Sizing Complexity)
Instead of forcing every project into the same heavy stack, matched architecture to each product's actual requirements:
- **Main Storefront + Ticketing (`Rollingcards`):** React 18 + Vite 6 + plain CSS + Vercel Serverless Functions (`api/`) + Supabase Postgres/Auth/Storage + Stripe + `pdfkit` + `qrcode` + `html5-qrcode` + Zoho SMTP (`nodemailer`).
  - *Concurrency & Money Safety:* Used Postgres row-level locking (`FOR UPDATE` in `reserve_event_tickets`) with 31-minute `ticket_holds` to prevent concurrent overselling during Stripe Checkout; enforced idempotent ticket creation via unique `(stripe_session_id, seat_index)` index + `email_claimed_at` lease/TTL + `emailed_at` stamp so webhook retries and `/api/ticket-pdf?sync=1` fallback never double-issue tickets or silently drop emails; served instant PDFs even if Zoho SMTP failed while leaving `emailed_at` null so Stripe's webhook retry still delivers the email; handled `charge.refunded` webhooks to void refunded tickets; built an atomic `check_in_ticket` Postgres RPC (`FOR UPDATE`) so two door scanners cannot double-check-in a ticket; built `get_event_ticket_stats()` Postgres RPC to avoid Supabase's 1,000-row client query ceiling.
  - *Local Dev & Performance:* Wrote custom Vite dev middleware (`vite.config.js`) to run Vercel serverless routes locally on port 3000 with raw-stream passthrough for Stripe webhook signature verification; lazy-loaded `/admin` and `html5-qrcode` out of the public bundle; used `createPortal` + modal flags so scrolling inside modals wouldn't hijack the custom 3D dice scroll stage.
  - *Contact Form Abuse Guardrails:* Added honeypot field, input length limits, header injection sanitization, and per-IP sliding-window rate limiting on `/api/send-email`.
- **Multi-Game Database Isolation (`StupidDebates`):** Prefixed all Postgres tables, indexes, triggers, and RLS policies (`stupiddebates_*`) so multiple games could safely share a single Supabase database without schema or policy collisions.
- **Real-Time Multiplayer Games (`FreeRapper`, `StupidDebates`):** React 18 + Vite + Supabase Postgres/Realtime lobbies with QR/code join, Big Screen + Phone dual views, seat reclamation on reconnect (matching name/avatar or session rejoin), and game-specific state machines (e.g., Cypher Jury voting in *Free Rapper*; Judge Mode, fair queue balancing, and 2-player vs. large-group champion rotation in *Stupid Debates*).
- **3D Interactive Single-Device Game (`Icebreakers`):** Vanilla JS + Vite + **Three.js** (`IceBlockScene.js`) procedural WebGL glacial ice-shatter/refreeze animation synced to DOM layout coordinates + Supabase-backed bilingual prompt deck.
- **Zero-Framework Pass-and-Play Game (`SoRRY-Mom`):** Deliberately chose vanilla HTML/CSS/JS with zero build framework or backend because a local pass-and-play card deck ("classified evidence folder" UI) needed fast static delivery, not React or a database.

#### Cross-App Mobile Hardening (After Real-World Failures)
- **Desktop vs. Mobile PDF Split (`CollaborateSection.jsx`):** After an embedded PDF viewer for the venue event proposal worked on desktop but broke on mobile in production, split the implementation intentionally—inline modal viewer on desktop, new-tab native open on mobile (`isMobileBrowser()`).
- **Mobile Browser Back-Button State Management:** Desktop testing masked that Android/Chrome mobile hardware back buttons exit SPAs and wipe in-progress game lobbies or modals. Implemented explicit `window.history.pushState` / `popstate` handling across the storefront modals, *Free Rapper*, and *Stupid Debates* so pressing Back behaves predictably instead of killing active sessions.

---

### 3. Stakeholder / Customer Dynamics (Critical FDE Signal)
- **Non-Technical Co-Founder Operating Loop (Érika → Production Software):**
  - *Asset Contract:* Established an SVG-first handoff convention with Érika (branding boards with exact hex palettes + SVG logos, avatars, and card graphics) because SVGs scale cleanly across screen sizes and integrate reliably in code/CSS.
  - *Spec Extraction to Eliminate Ambiguity (`/grill-me` Loop):* Rather than coding directly from rough rules and guessing edge cases, ran Érika's written game rules through an adversarial Q&A spec process (`/grill-me`) to surface unstated rules and edge cases, then brought those concrete questions back to Érika to lock down final behavior before implementation.
  - *Solo Verification Without Blocking on Testers (Demo / Debug Mode):* Built an offline `DemoToolbar` / demo mode inside games to jump directly to any game phase, simulate mock players, and switch between player/host perspectives solo—specifically to audit whether the implemented rules actually matched Érika's written game rules without needing a full group of players for every tweak.
  - *UI Direction Without Hand-Holding:* Érika provides art/color direction, not UI wireframes. Translated her brand boards into full interfaces by referencing Dribbble patterns, generating exploratory visual concepts, and building multi-variant HTML prototypes (e.g., `approach-1.html` through `approach-5c.html` on Rollingcards; `VariantSwitcher.jsx` on *Free Rapper*) to visually compare and narrow down to one non-generic tabletop layout.
  - *Technical Enablement for Marketing:* Built a programmatic 60 FPS 1080×1920 Instagram Reel promo renderer for *Stupid Debates* (`scripts/render-promo.mjs` via `playwright-core` + `PromoStage.jsx` spring physics + Remotion `promo-video/`) directly on top of the real game UI to generate marketing assets.
- **Live Field Playtest Failure & Same-Night Recovery (~10-Person Bar Test):**
  - *What happened:* Tested *Stupid Debates* live at a bar around a table with ~10 friends at the end of the night.
  - *What broke:* The "Big Screen" host mode had been designed assuming a laptop or projector. At a real bar, everyone only had phones—so the Big Screen layout glitched, the QR code was unreadable/unscannable on a small phone screen, and when the host accidentally tapped Chrome's mobile back button, it exited the host view and orphaned the lobby, forcing all ~10 people to re-join from scratch.
  - *What changed:* Went home that same night and re-engineered Big Screen / host mode to work cleanly on mobile phones (plus host-also-playing and rejoin flows) and hardened mobile back-button handling across both *Stupid Debates* and *Free Rapper*.

---

### 4. Tools & AI in Context
- **Exact Stack Across All 5 Repos:**
  - *Frontend:* JavaScript (ES Modules), TypeScript (Remotion promo video), React 18, Vite 5/6, HTML5, Plain CSS (custom 3D transforms, FLIP transitions, responsive mobile), Three.js (WebGL), Blender (pre-rendered 3D dice intro `.mp4`/`.webm`).
  - *Backend & Data:* Node.js, Vercel Serverless Functions, Supabase (PostgreSQL, Row Level Security, PL/pgSQL RPCs with `FOR UPDATE` locking, Auth, Storage, Realtime), Stripe API (Checkout Sessions, Webhooks, Refunds, CAD/tax rates), `pdfkit`, `qrcode`, `html5-qrcode`, `nodemailer` (Zoho SMTP).
  - *Testing, Tooling & Deployment:* `node --test` (5 backend unit/integration test suites covering holds, fulfillment races, webhook signatures, email rate limiting, ticket code normalization), Playwright (`playwright-core`), Remotion, Git/GitHub, GitHub Actions (`vercel pull` → `vercel build` → `vercel deploy --prebuilt`), Vercel Web Analytics.
- **How AI Was Actually Used & Constrained:**
  - *Role of AI:* Used AI coding agents and specialized skills (`/grill-me` for edge-case spec extraction, `/impeccable` for anti-slop UI guardrails, Stripe best-practice skills) as implementation glue while maintaining strict human ownership over specs, testing, and brand fidelity.
  - *Where AI Failed & Required Human Diagnosis:*
    1. **Production Mobile PDF Failure:** AI-generated inline PDF embed worked on desktop but failed on real mobile devices in production; caught via manual production testing on a phone and resolved by splitting desktop modal vs. mobile new-tab behavior.
    2. **Mobile Browser Back-Button Blind Spot:** AI (and desktop-only testing) missed how Chrome mobile's hardware back button destroys SPA game lobbies and host sessions; caught in the live bar test and fixed via explicit History API (`pushState`/`popstate`) state management.
    3. **Real-World Context Blind Spot:** Even with design skills (`/impeccable`), AI optimized for ideal desktop/projector scenarios and missed the small-screen, phone-only bar tabletop context until real humans exposed it.
    4. **Rule Verification:** Never trusted AI's translation of game rules at face value—built offline Demo/Mock-Player tooling to manually step through every phase and verify fidelity against Érika's rules.

---

### 5. Observable Outcomes (Verified Facts Only)
- **Shipped Multi-App Ecosystem:** Designed, built, and deployed 5 live web repositories under `rollingcards.ca` (`www`, `freerapper`, `stupiddebates`, `icebreakers`, `sorrymom`), all supporting bilingual Quebec French (`fr-CA`) and English (`en`) public experiences (with an English-only authenticated `/admin` & `/scan` staff portal).
- **Verified Payment-to-Door Pipeline (Pre-Launch for Public Events):** Verified the custom Stripe + Supabase + Zoho + PDF + QR door check-in pipeline end-to-end—including a **real-money $1 live test event**—confirming capacity holds, idempotent webhook fulfillment, bundled bilingual QR/PDF email delivery, duplicate-scan rejection on `/scan`, and automated `node --test` coverage. *(Status: No public paid events hosted yet; ready for first venue booking.)*
- **Field-Driven Reliability Fixes:** Live ~10-person bar playtest of *Stupid Debates* directly uncovered and resolved critical mobile UX failures (mobile-ready Big Screen host mode, host-can-play/rejoin support, and cross-app mobile Chrome back-button protection).
- **Repeatable Studio Delivery Loop:** Established a repeatable co-founder pipeline (Érika's brand board + SVG assets + written rules → `/grill-me` edge-case spec → divergent HTML prototyping → Demo-Mode rule verification → Vercel deploy) capable of taking a written game concept to a deployed web app ahead of future physical print runs.

---

## Part 2: Employer Perspective Check (`/experience-perspective-auditor`)

### Strongest Signal
**Your live ~10-person bar playtest failure + same-night mobile re-architecture, paired with your Demo Mode + `/grill-me` spec workflow.**  
An experienced FDE hiring manager does *not* get impressed by "I built a React/Supabase app with AI" anymore. They *do* respect an engineer who:
1. Took software into a messy real-world environment (a bar with 10 people and no projector), watched their assumptions blow up live (broken QR, unreadable host screen, Chrome back button nuking the lobby), and immediately redesigned the product for how humans actually behave.
2. Built internal verification tooling (offline Demo Mode with mock players & phase switching) and an adversarial spec loop (`/grill-me` → stakeholder clarification) specifically because they didn't blindly trust AI output against a non-technical stakeholder's rules.
3. Backed the main app's ticketing pipeline with real database concurrency primitives (`FOR UPDATE` row locks, 31-minute holds, idempotent unique keys, email claim leases, and `node --test` suites) instead of toy CRUD.

### Weakest Spots & Likely Skeptical Interviewer Pushback
Expect a sharp senior engineer or FDE interviewer to probe these 3 exact weak spots:

1. **"Be honest—how much of that Postgres `FOR UPDATE` locking, webhook idempotency, and Three.js code did AI write vs. you? Walk me through what happens if Stripe's webhook and `/api/ticket-pdf?sync=1` hit at the exact same millisecond."**
   - *Why they'll ask:* The backend code in `Rollingcards` (atomic holds, `23505` race handling, `email_claimed_at` lease TTLs, `bodyParser: false` raw signature verification) is senior-level for an internship candidate, and you openly use AI workflows. If you can't trace the exact race condition on a whiteboard without looking at the code, it will trip their BS detector immediately.
   - *How to prepare:* Be able to draw the exact sequence diagram for `create-checkout-session.js` → `reserve_event_tickets` (`FOR UPDATE`) → Stripe Checkout → concurrent `stripe-webhook.js` & `ticket-pdf.js` hitting `fulfill-session.js` (`23505` catch + `email_claimed_at` lease + `emailed_at` stamp). Own openly that AI helped write the code while you directed architecture, verified failure modes, and caught real bugs.
2. **"Why did you spend time building custom ticketing, PDF generation, and Zoho SMTP from scratch when you haven't hosted a single paid public event yet? Isn't that classic over-engineering?"**
   - *Why they'll ask:* FDEs are judged heavily on speed-to-value and avoiding premature engineering. Building a full ticketing engine before having paying customers is a classic yellow flag if framed poorly.
   - *How to prepare:* Don't get defensive. Acknowledge the tradeoff candidly: *"If I were doing this for a client on a 1-week deadline, I'd probably ship Luma/Eventbrite first and replace it later. Here, we had $0 budget, needed bilingual Quebec-French brand control, wanted zero per-ticket fees for low-margin Montreal bar nights, and I explicitly used it to learn production payment concurrency, webhooks, and Postgres locking—while cutting a 5th game (`Dealbreakers`) so we stayed focused on being revenue-ready."* That answer shows **mature judgment** instead of blind over-engineering.
3. **"Your real-world usage is basically 10 friends at a bar and a $1 self-test. How do you know any of this holds up with strangers who aren't forgiving?"**
   - *Why they'll ask:* Real external users break things in ways friends don't.
   - *How to prepare:* Lean into the honesty—never inflate "10 friends" into "dozens of active users." Instead, highlight *how much signal* you extracted from even one chaotic 10-person bar test (mobile host mode, QR readability, Chrome back button, rejoin/seat reclamation) and how you compensated for low live traffic with real-money $1 production testing, offline Demo Mode state testing, and automated unit tests (`node --test`). Bonus: running even 1–2 real public playtests or a real paid event before interviews would immediately close this gap.

---

## Part 3: Verified Skills Inventory & Resume Blueprint (`/tech-resume-optimizer` & `/resume-section-builder`)

> **Important per `/experience-perspective-auditor`:** This document intentionally stops short of writing polished resume bullets so you can feed Part 1 cleanly into a bullet-writing pass later. Below is the verified skills taxonomy and section structure calibrated for **FDE & SWE Internships**.

### Categorized Technical & FDE Skills (Verified Across All 5 Repos)
*Only list skills below that you can explain and debug live in an interview.*

- **Languages:** JavaScript (ES6+), TypeScript, SQL (PostgreSQL / PL/pgSQL), HTML5, CSS3
- **Frontend & Interactive UI:** React 18, Vite, Three.js (WebGL), Responsive Mobile-First UI, History API (`pushState`/`popstate`), CSS 3D Transforms & FLIP Animations, Bilingual i18n (`en` / `fr-CA`)
- **Backend, APIs & Payments:** Node.js, Vercel Serverless Functions, REST APIs, Stripe API (Checkout Sessions, Webhooks, Refunds, Signature Verification), SMTP Email Delivery (`nodemailer`), Server-Side PDF & QR Generation (`pdfkit`, `qrcode`, `html5-qrcode`)
- **Databases & Security:** Supabase, PostgreSQL (Row Level Security, Atomic RPCs, `FOR UPDATE` Row Locking, Unique Constraints, Schema Namespacing, Migrations), Auth & Storage Policies, Rate Limiting & Input Sanitization
- **Testing, DevOps & Automation:** Node Native Test Runner (`node --test`), Git & GitHub, GitHub Actions CI/CD, Vercel Prebuilt Deployments, Playwright (`playwright-core`), Remotion (Programmatic Video), Blender (Asset Pipeline)
- **FDE / Product Engineering Capabilities** *(demonstrate inside bullets—do NOT dump as a "Soft Skills" list)*:
  - Non-technical stakeholder discovery & adversarial edge-case specification
  - Rapid multi-variant prototyping & design-system faithful implementation (SVG/Charte Graphique)
  - Internal QA/simulation tooling (offline Demo Mode with mock multiplayer state)
  - Field testing, mobile production debugging, and rapid post-incident iteration
  - Build-vs-buy tradeoff analysis and milestone scoping

### Per-Project Technical Quick Reference (For Tailoring Applications)

| System / Repo | Stack | Best FDE / SWE Signal to Highlight |
|---|---|---|
| **Rollingcards Platform & Ticketing** (`www.rollingcards.ca`) | React 18, Vite 6, Vercel Serverless, Supabase Postgres/Auth/Storage, Stripe, `pdfkit`, `qrcode`, `html5-qrcode`, Zoho SMTP, `node --test` | Production payment concurrency (`FOR UPDATE` 31-min holds, idempotent webhook + PDF sync fallback, refund voiding, atomic door QR check-in, custom local serverless Vite middleware, desktop vs. mobile PDF fallback). |
| **Stupid Debates** (`stupiddebates.rollingcards.ca`) | React 18, Vite 6, Supabase Realtime/Postgres (`stupiddebates_*`), `qrcode`, Playwright + Remotion promo pipeline | Field-tested live with ~10 people at a bar → same-night mobile Big Screen & Chrome back-button overhaul; offline `DemoToolbar` player/phase simulator; shared-DB schema namespacing; automated 60 FPS promo video renderer. |
| **Free Rapper** (`freerapper.rollingcards.ca`) | React 18, Vite 5, Supabase Realtime/Postgres, `canvas-confetti`, bilingual `en`/`fr-CA` | First digital prototype turned from co-founder concept/rules into real-time multiplayer + solo app; Cypher Jury voting state machine; seat reclamation on reconnect; Big Screen mobile adaptation. |
| **Icebreakers** (`icebreakers.rollingcards.ca`) | Vanilla JS, Vite 6, Three.js (WebGL), Supabase Postgres | Custom Three.js glacial ice-shatter/refreeze animation dynamically synced to DOM layout bounds (`_syncStageTransform`) + bilingual prompt deck. |
| **Sorry Mom** (`sorrymom.rollingcards.ca`) | Vanilla HTML/CSS/JS (Zero framework) | Deliberate architectural restraint—shipped tactile "classified evidence folder" card game with zero runtime dependencies or backend overhead. |

### Resume Section Blueprint for FDE Internships (`/resume-section-builder` + `/tech-resume-optimizer`)

1. **Recommended Section Order (Student / Internship Candidate):**
   1. **Contact** — Name, Montreal, QC (or target location), email, GitHub, LinkedIn, live portfolio/`rollingcards.ca`.
   2. **Education** — Computer Engineering degree, expected graduation, GPA (if ≥ 3.5), relevant systems/DB/software coursework.
   3. **Technical Skills** — Categorized format (Languages, Frontend, Backend/DB, Payments/Tools) tailored to the JD. Skip "Microsoft Office", skill bars, and standalone "Soft Skills" lists.
   4. **Experience** — List **Rollingcards (Co-Founder & Sole Software Engineer | Montreal, QC | 2026 – Present)** here (not buried in Projects!) because you operated as a real co-founder shipping multi-app software, collaborating with a non-technical co-founder, and building payment/event ops—not a class assignment. Allocate **4–5 strong bullets** covering: (a) stakeholder spec/demo-mode workflow, (b) payment/ticketing concurrency & reliability, (c) field bar playtest → mobile architecture recovery, and (d) multi-app technical range/scoping.
   5. **Projects** — Feature 1–2 other distinct technical projects (or break out *Stupid Debates* / *Icebreakers* only if you need to fill space and have no other strong projects; avoid duplicating the same facts twice).
   6. **Skip Professional Summary** — For internship candidates, 1 page is tight; let Education + Skills + Rollingcards Experience speak immediately.

2. **GitHub & Portfolio Readiness Checklist (`/tech-resume-optimizer`):**
   - [ ] Pin `Rollingcards`, `StupidDebates`, and `FreeRapper` (plus your best non-Rollingcards systems/CS repo) on GitHub.
   - [ ] Write crisp READMEs for each pinned repo covering: what it solves, architecture diagram (especially the Stripe + Supabase hold/webhook/check-in flow!), how to run locally, live link, and your exact technical role vs. Érika's art/rules role.
   - [ ] Keep live demos cleanly working on mobile (recruiters and FDE interviewers often tap portfolio links on their phones!).

3. **Technical Gaps to Watch for FDE Internships:**
   - **Backend Language Breadth (Python / Go / Java):** Many FDE teams (e.g., Palantir, AI startups, enterprise deployment teams) test Python or TypeScript heavily in interviews. If you know Python from Computer Engineering coursework, pair it with your JS/TS + SQL work and make sure your DSA/coding interview fluency is sharp in Python or TypeScript.
   - **Real External User Proof:** Running even one live public Montreal game night using your custom ticketing + `/scan` app—and logging real check-in throughput or user fixes—will turn your #1 weakest spot into a killer FDE story.
