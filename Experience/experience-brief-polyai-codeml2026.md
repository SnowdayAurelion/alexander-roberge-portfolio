# Validated Raw Experience Data Brief — PolyAI (CodeML 2026 Event Registration Manager)

> **Purpose:** Employer-validated raw experience data compiled via `experience-perspective-auditor` from repository inspection (`EventRegistrationManager`, 301 commits, Aug–Oct 2026) and direct intake interview. Intentionally unpolished—ready to feed into a separate resume-writing or interview-prep workflow.

---

## 1. Role / Project & Target Lens

- **Role / Context:** Project Lead & Primary Developer, PolyAI (Polytechnique Montréal AI Student Club) — built and shipped the **EventRegistrationManager** web platform for **CodeML 2026** (Aug–Oct 2026, ~7 weeks, built after hours alongside a 9-to-5 job).
- **Team Structure (Honest Ground Truth):** Led a small student engineering team of 2 computer engineering undergrads alongside own primary development.
  - **Alexander (Project Lead / Primary Dev):** Owned core architecture, Supabase Postgres schema/migrations, environment & secrets setup (n8n-to-`.env` sync), HTML prototyping, GitHub Projects sprint scoping, executive alignment, and all high-risk/sensitive operational workflows (Gmail invite/RSVP/feedback pipelines, 60s Google Sheets sync, Discord verification, sponsor tracker, post-event reporting).
  - **Teammate 1 (Christian Jeune):** Built the initial FastAPI/Docker/GitHub Actions VPS CI/CD rollback pipeline, cross-app deployment wiring, RBAC/stats refinements, and frontend/mobile UI polish ("de-slopping" AI-generated UI for phones).
  - **Teammate 2:** Onboarded to the team/project board, but had permission and midterm schedule blockers and contributed 0 merged commits.
- **Target Employer Lens:** Internships in **Forward Deployed Engineering (FDE)**, **AI-Era Software Engineering (SWE)**, and general **Software Engineering**.

---

## 2. The Messy Problem

- **Fragile predecessor:** ~9 months earlier, Alexander had built a single-event check-in app solo in 1 week using **n8n**. It was tightly coupled to one event, hard to collaborate on in a real engineering workflow, and lacked proper version control, testing, or multi-event reuse.
- **Scale & operational risk:** CodeML 2026 scaled to nearly **500 registrants (494)** with non-technical volunteers and staff operating check-in and meal tracking on mobile phones at the door, where UI mistakes or stale data directly cause physical queues.
- **No accountability or auditability:** The previous setup used shared event-level logins, meaning organizers could not trace which volunteer scanned which attendee, investigate errors, or detect shared/compromised codes.
- **Fragmented club data & upstream schema drift:** Registration lived in a Google Form owned by another club member, credentials lived in n8n, and Discord verification depended on manually entered usernames—including an upstream surprise where the form owner did not make the Discord username field required until 100+ participants had already registered.

---

## 3. Decisions & Tradeoffs Owned

- **Replaced n8n with a full-code FastAPI + Supabase + GitHub workflow:** Initially assumed n8n's visual builder would make student collaboration easier. Based on prior industry work experience, recognized that real engineering collaboration scales much better via GitHub, code, CI, and AI coding agents—so rebuilt the platform as a clean Python/FastAPI app with a 60-second in-app background Google Sheets sync (`app/sync/codeml_2026.py`), while adding an automated n8n-to-`.env` credential sync step in GitHub Actions so the club could still manage secrets from n8n.
- **Individual 3-character access codes + strict RBAC (`Volunteer` vs `Staff` vs `Organizer`):**
  - Replaced shared event passwords with per-person 3-character codes stored in `access_codes`, balancing fast door login on mobile with full scan attribution (`scan_logs.scanned_by_user_id` + timestamps).
  - Restricted the live statistics dashboard and audit trail to Staff/Organizers so volunteers could scan attendees and see their own personal scan count without accessing sensitive attendee/aggregate club data.
  - Added a subtle personal scan counter in the corner of each volunteer's scanner screen as lightweight gamification, deliberately avoiding a full public leaderboard to keep the door UI focused and uncluttered.
- **Vanilla HTML/CSS/JS SPA over React:** Deliberately avoided a frontend framework like React to reduce build/state complexity and visual glitches, prioritizing reliability and speed on volunteers' phones. Served same-origin from FastAPI (`app/static/`) to eliminate CORS overhead.
- **Atomic database claim to eliminate duplicate-email race conditions (commit `eb00f69`):** Caught a concurrency/timing bug where invitation emails could be sent twice to the same registrant. Replaced post-send status updates with an atomic PostgreSQL claim (`UPDATE registrations SET email_sent = TRUE, email_sent_at = now() WHERE id = %s AND email_sent = FALSE RETURNING id`) *before* calling the Gmail API, automatically reverting the flag if sending failed.
- **Production safety guardrails & canary rollouts after an early email incident:** During initial email setup, accidentally sent a bare placeholder invite template to ~200–250 people. Turned that failure into concrete engineering safeguards:
  - Default-safe architecture: `email_whitelist_enabled = TRUE` with an empty whitelist by default so pressing send blocks everyone unless explicitly configured.
  - Zero-network local HTML preview generation (`test_emails/`) + single-address test sends to personal email before any live send.
  - Multi-step UI confirmation popups clearly stating blast radius before executing live actions.
  - Canary batching in production: rolling out new email features in small batches (~5 recipients at a time) to verify real delivery before full sends.
  - Physically removing/omitting live `.env` API keys during risky AI-assisted development sessions.
- **Deliberate scope cuts to hit the event deadline:**
  - Chose *not* to build a separate global "Manager" role (cross-event super-admin) distinct from the per-event "Admin" role because only one event was imminent with a ~1-month deadline; consolidated authority into Admin and moved non-urgent ideas into a "Not Urgent" backlog on GitHub Projects.

---

## 4. Stakeholder / Customer Dynamics

- **Stakeholders:** PolyAI Executive Team (President and Vice Presidents), club event organizers (including the Google Form owner), staff, and event-day volunteers.
- **Prototype-first requirement alignment:** Used Gemini to rapidly build interactive HTML prototypes populated with realistic sample data and presented them directly to the PolyAI executive team (President + VPs) before writing production code. Once approved, translated the prototype into concrete requirements and tracked them in GitHub Projects across 2 flexible sprints where teammates could claim or open issues.
- **Handling upstream non-technical dependencies:** When the club's Google Form owner omitted Discord username as a required field for the first 100+ registrants, coordinated with them to enforce the field going forward and built Discord reminder tooling to close the gap.
- **Incident recovery & communication:** Immediately owned the accidental ~200–250-person test email blast by replying to recipients to clarify it was a test email and no action was needed, defusing confusion without hurting event trust.
- **Live user audience:** Non-technical volunteers used the mobile QR scanner at the door; staff and club executives used individual access codes to monitor live SQL-backed attendance and check-in statistics during the event.

---

## 5. Tools & AI in Context

- **Tech Stack:**
  - **Backend:** Python 3.12, FastAPI, Uvicorn, async Psycopg 3, PyJWT (RBAC + short-lived signed undo receipts), Segno (QR generation).
  - **Database:** Supabase PostgreSQL (17 SQL migrations, derived check-in/meal state from append-only `scan_logs`, `timestamptz` with `America/Toronto` timezone handling).
  - **Integrations:** Google Sheets API & Gmail API (OAuth2, including on-demand Gmail thread scraping for post-event feedback), Discord REST API v10 (`httpx` + 5-minute TTL cache).
  - **Frontend:** Vanilla HTML5, CSS3, JavaScript SPA + `jsQR` camera scanning.
  - **Infra / DevOps:** Docker, Docker Compose (healthchecks + persistent audit log volume mount), Nginx on Hostinger VPS (`codeml.n8npolyai.ca`), GitHub Actions CI/CD (`pytest`, Docker build validation, SSH host-key pinning, `/health` DB-ping rollback, automated failure issue creation), GitHub Projects.
  - **Analytics:** Live SQL stats dashboard + post-event Python reporting (`pandas`, `Plotly`).
- **AI Workflow & Delegation Strategy:**
  - **Gemini:** Fast interactive HTML prototyping with realistic sample data to validate UX and scope with executives before engineering.
  - **Antigravity:** Core AI-assisted development for database setup, backend integrations, and sensitive operational logic.
  - **Asynchronous AI coding agent (`google-labs-jules[bot]`, ~57 co-authored PRs):** Scoped strictly to small, low-risk feature tweaks filed as GitHub issues (sometimes from mobile while away from the desk) and merged only after PR review. *(Note: Jules has since been discontinued—frame around the engineering pattern of orchestrating async PR agents on bounded, low-risk tickets rather than relying on the tool name alone.)*
  - **Human vs. AI boundary:** Kept sensitive, context-heavy work (club DB setup, `.env`/credentials, email dispatch) under direct personal control; delegated multi-app infrastructure wiring (VPS CI/CD) and UX/mobile polish ("anti-AI-slop" UI cleanup) to human teammate; enforced hard safety constraints and removed live `.env` keys when letting AI work near destructive or external-facing code.

---

## 6. Observable Outcomes (Verified Facts Only)

- **Delivered for CodeML 2026:** Production system shipped in time for **CodeML 2026** (Oct 2026) after ~7 weeks of after-hours development alongside a 9-to-5 job, enabling pre-event testing on real registration data without corrupting production records.
- **Verified CodeML 2026 production metrics (from database / live SQL stats):**
  - **494 registered participants** processed through the invite/RSVP email pipeline.
  - **318 participants checked in** at the live event. *(Do NOT inflate to "350+"—see Employer Reality Check below.)*
  - **136 participants verified** in the club Discord server (limited by the initial 100+ form submissions missing a required Discord handle).
  - **24 volunteers invited**, **19 confirmed**, and **42% (~10 volunteers) actively scanning** at the door, alongside staff and executives tracking live SQL-derived event metrics.
- **Operational reliability:** Eliminated duplicate email dispatch via atomic Postgres row claiming (`eb00f69`) and enforced default-safe whitelist + canary batching (5-user test waves) on production email sends.
- **Multi-event reusability:** Architected to spin up future PolyAI events (QR codes, check-in, access codes, email settings) without rewriting the app; **not yet battle-tested on a second event**.

---

## 7. Employer Perspective Check (Hiring Manager Reality Check)

### Strongest Signal
**Production safety maturity + honest operational engineering.** Most students brag about "using AI to ship fast." What an experienced FDE or SWE hiring manager will actually respect here is:
1. Owning a real mistake (accidental ~200-person test email) and engineering systematic guardrails in response (default-on whitelist, local HTML-only previews, atomic Postgres `WHERE email_sent = FALSE RETURNING id` claim to kill a duplicate-send race condition in `eb00f69`, canary 5-email production batches, stripping `.env` keys during risky AI sessions).
2. Deliberate task-routing discipline: knowing what to delegate to async AI agents (small, low-risk GitHub issues), what to hand to a human teammate (cross-system CI/CD and de-slopping mobile UI), and what to hold personally (DB, secrets, external email blast radius).

### Weakest Spots / Likely Pushback (Prepare for These)

1. **Do NOT inflate "318 checked in" to "350+" or claim both undergrads actively shipped code.**
   - *Why a senior dev will catch this:* "494 registered, 318 checked in" is **already a strong, credible metric** (64% attendance rate for a student hackathon is completely normal and realistic). Saying "350+" because someone else rounded up creates an unnecessary integrity risk if anyone ever sees your report or asks follow-up numbers.
   - Similarly, on the team size: it is fine to say you **led a 2-student engineering team** (weekly syncs, GitHub Projects sprints), *as long as* you never claim both built features. If an interviewer asks *"What did each engineer ship?"* or checks the git history, saying *"One teammate owned CI/CD and mobile UI polish while the second was blocked by permissions/midterms, so I absorbed the core backend/DB/email scope to hit the deadline"* actually sounds **more** senior and FDE-ready than faking equal output.

2. **Probing Question 1 (Ownership vs. Teammate):**
   > *"Looking at your repo, Christian built the Docker/GitHub Actions rollback pipeline and mobile UI polish, and ~70 commits came from AI bots. Walk me through one hard backend or database bug you personally diagnosed and fixed from first principles without relying on AI to guess."*
   - **Be ready with:** Commit `eb00f69` (atomic Postgres row claim to stop duplicate invite emails + rollback on Gmail API failure) and/or the n8n credential flattening/sync pipeline and Supabase pooling/sync issues.

3. **Probing Question 2 (Oct 5 Event-Day Commits & Live Operations):**
   > *"Your git log shows commits on October 5 (`when a meal is scanned, check in participant if not already`, `allowed meals is daily`, `removed duplicate scans from UI`, `Added feedback system`)—why were those changed right around the event, and did anything actually go wrong at the door?"*
   - **Heads-up:** You said "ignore the commit on the day of the event, I don't know why that was." Before an interview, spend 2 minutes checking `git show 0aadff3 b7992fb 042e4bc`! Those look like classic, super-relatable real-world edge cases (e.g., an attendee grabbing food before checking in at the entrance, or multi-day daily meal limits). Being able to explain your own commits fluently is a hard pass/fail check in technical interviews.

4. **Probing Question 3 (Reusability & FDE Scoping):**
   > *"You built a multi-event system, but it has only run one event and `app/sync/codeml_2026.py` still hardcodes CodeML's spreadsheet ID and column mapping. If PolyAI runs a totally different event tomorrow with a different registration form, what actually breaks or requires code changes?"*
   - **Be ready with:** An honest answer—check-in, QR codes, access codes, email templates, and stats are event-agnostic via DB config, while form-to-DB sync currently requires adding a lightweight event-specific column mapper module (documented in `docs/sync-codeml-2026.md`) rather than over-engineering a generic form-mapping UI before event #2 existed.
