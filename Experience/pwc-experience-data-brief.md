# PwC Experience Data Brief

*Unpolished, verified facts audited from [pwcexperienceportfolio.md](pwcexperienceportfolio.md) and [Transcribed answers text.txt](Transcribed%20answers%20text.txt).*

---

## Role / Project & Target Lens

- **Role:** Cloud, Data, & AI Contractor (8-month internship), PwC Canada — Montreal, QC (`May 2026 – December 2026`)
- **Target Lens:** **Forward-Deployed Engineer (FDE)** (primary interest), plus **AI Engineer** and **Full-Stack SWE** internships — emphasizing fast, constraint-driven execution over pure Data Engineering.

---

## The Messy Problem

- **Enterprise data mapping (Excel):** Client mapping tasks required cross-referencing values across multiple interdependent workbooks and multi-sheet reference catalogs (e.g., verifying whether fields existed across 3+ sheets of an existing database schema reference to populate another company's target files). Manual lookups and copy-pasting took ~3–4 hours per task and carried high risk of human error under same-day deadlines.
- **Client-side reporting bottleneck under security locks:** Filling recurring PowerPoint decks from transcripts took ~10–15 minutes of manual copy-pasting per deck, and the client environment banned external LLM APIs for security reasons (only Microsoft Copilot was approved).
- **Codebase visualization app:** An existing internal node-graph codebase visualizer (4-person team: 3 interns + 1 associate lead) was laggy when nodes interacted and cluttered with raw internal details (such as node IDs) that clients didn't need.
- **Enterprise UI redesign:** Needed a full UI refresh (login page, dashboards, buttons, loading states) for an internal cloud cost-management app, while initial prototypes drifted into flashy landing-page/game-like concepts and rebuilding every prototype inside React (`npm run dev`) was slow and burned agent tokens.
- **AI PowerPoint skill token burn:** PwC's custom Claude Code branded PowerPoint skill burned heavy tokens on small edits because Claude re-read the entire deck, took screenshots of each slide, and regenerated the whole PowerPoint from scratch ~3 times per run without user input.
- **Intern knowledge loss (self-initiated):** New interns' learnings and coach feedback lived scattered across chats instead of a searchable shared place.

---

## Decisions & Tradeoffs Owned

- **Local Python/Tkinter + Copilot hybrid (under client security constraints):** Built a local Python GUI (`Tkinter`, `python-pptx`, `{{placeholder}}` templates) instead of a web app or direct LLM API call because client security blocked external AI APIs. Prototyped internally with mock data first, then ran it locally on the client side. Kept v1 narrow around predictable template placeholders (skipping missing fields gracefully).
- **HTML-first prototyping instead of React-first:** Stopped generating UI design variations inside React to avoid repeated `npm run dev` setup and heavy agent token burn; prototyped variations as standalone lightweight HTML files first, then brought the chosen direction into React.
- **Custom Bash + Git worktree parallel-agent workflow:** When company restrictions blocked third-party multi-agent tooling, wrote a custom Bash script taking a branch name parameter to create a Git worktree and auto-open a separate VS Code window. Ran **3 parallel Claude agents** on separate design directions (e.g., cloud, parallelogram, gradient), expanded variations inside each worktree, and merged the selected winner back.
- **Splitting PowerPoint generation vs. editing across models (AI cost tradeoff):** First tested adding an editing sub-skill directly to the Claude PowerPoint skill — **failed** because Claude still regenerated decks from scratch. Pivoted to a two-tool workflow: keep Claude for initial branded deck generation, and offload small/fine edits to a custom **Microsoft Copilot** agent (separate billing/token plan, branded template context, supports sketch-to-drawing).
- **Debugging live Azure deployment breakage:** A merged PR broke the live Azure deployment due to a file-size upload limit in the Azure deployment configuration. Diagnosed the limit, implemented the Azure config fix in ~20 minutes, optimized the repo/deployment file to prevent recurrence, and adopted local pre-push testing afterward.
- **Scrapping over-engineered UI concepts:** Built complex animated concepts (a clockwork/trapezoid grid modeled from Wikipedia watch-mechanism math, and interactive floating parallelograms dropping into AI/CPU/Storage buckets on hover). Dropped them after mentor critique that they felt like a game/landing page rather than a calm enterprise login/dashboard, shifting to a clean cloud-themed UI + tweaks bar.
- **Deliberately shelving self-initiated intern app:** After associate feedback pushed back (*"Why not just use Teams or Excel?"*), narrowed the value prop to an AI-searchable shared database of past intern/coach tips matched to a new intern's active tasks — then paused the project to prioritize higher-impact PwC team work.

---

## Stakeholder / Customer Dynamics

- **Client data-mapping verification loop:** Confirmed requirements upfront, asked clarifying questions on nuances, tried ~20 minutes independently before escalating blockers, completed a few sample entries first for client sign-off before automating the rest, and had clients validate final output via random spot-checks.
- **Multi-tier executive demo approval:** Recorded a ~2-minute voiceover demo of the codebase visualizer that went through approval by an associate lead, **2 directors**, and a **partner**, then went to a major public-sector client *(keep client name confidential)* who wanted to proceed and customize it with the team.
- **Senior mentor calibration:** Spent ~3 hours misaligned on landing-page concepts and ~3 hours learning the mentor's UI workflow/standards, then ~12 aligned hours (~15 hours total) executing the full login + dashboard redesign.
- **Peer enablement (Obsidian):** Built a local-first Obsidian daily-note + master task aggregator and relationship graph; multiple interns and associates asked to adopt it and were guided through setting up their own local, secure setups.
- **Cross-office initiative:** Self-funded trips with 2 other interns to Toronto and Ottawa PwC offices for partner and practitioner coffee chats (`[no direct project outcome]`).

---

## Tools & AI in Context

- **Excel + Microsoft Copilot:** Manually worked through initial complex rows to verify logic, then used Copilot to build and adapt multi-workbook, multi-sheet lookup formulas (swapping workbook names across recurring client asks).
- **Python (`Tkinter`, `python-pptx`, `JSON`, `Regex`) + Microsoft Copilot:** Copilot handled transcript-to-JSON extraction under client security rules; local Python handled deterministic placeholder replacement in PowerPoint templates.
- **Claude Code / VS Code + Custom Skills + Git Worktrees:** Ran spec-first engineering using `mattpocock/skills` (`/grill-me`, phased spec files with checkboxes), `impeccable` for UI polish, and `find-skills` to avoid reinventing existing solutions; used custom Bash + Git worktrees to parallelize 3 Claude UI branches.
- **Obsidian Canvas + Dribbble + Wikipedia:** Built visual reference boards translating screenshots (e.g., minimalist weather UI) and natural phenomena math/descriptions into concrete UI specs for Claude.
- **Codebase visualizer stack:** Extended an existing internal repo (4-person team) using AI-assisted coding after researching options; worked on graph optimization/Neo4j transition, stripping noisy node metadata, dependency visualization, pinning, image export, keyboard shortcuts, and Azure deployment config. *(Direct hands-on depth with underlying graph/DB libraries was AI-assisted rather than written manually from scratch.)*
- **Token & quality evaluation (PowerPoint experiments):** Measured Claude token usage via `/usage`, estimated Copilot token usage via chat prompts (`[no native Copilot token counter]`), and evaluated slide visual quality by eye (checking for overlapping/misaligned shapes).

---

## Observable Outcomes

- **Excel cross-workbook mapping:** Cut task duration from **~3–4 hours manually** down to **~30–60 minutes** with fewer manual errors; passed client spot-checks on same-day deadlines. *(Replaces earlier `30–40%` estimate.)*
- **Client-side PowerPoint GUI:** Built in **2 days**; reduced manual copy-paste from **~10–15 minutes per deck to ~1 minute**; used repeatedly on the client side and approved by leadership. *(Adoption by other clients/teammates was limited because the task was niche.)*
- **Codebase visualizer & demo:** Removed severe graph lag, fixed a live Azure deployment size failure in **~20 minutes**, and delivered a partner/director-approved 2-minute demo that led a major public-sector client to request continuation and customization.
- **UI redesign:** Delivered full enterprise login + dashboard redesign in **~15 hours total** (~3h initial misalignment + ~3h mentor calibration + ~12h aligned execution). *(Replaces earlier `10+ hours saved for mentor` figure.)*
- **PowerPoint token-optimization workflow:** Identified the winning Claude-generate + Copilot-edit hybrid after proving the Claude-only sub-skill failed. **Status:** `[in progress — not yet reviewed or rolled out; exact token % reduction not recorded]`; planned for Cloud, Data & AI team + future intern onboarding video.
- **Obsidian setup:** Helped multiple interns and associates adopt local task/note systems (`[no headcount recorded]`).
- **Toronto/Ottawa office visits:** Multiple partner/practitioner coffee chats (`[no direct project outcome]`).

---

## Hiring Manager Reality Check

### Strongest Signal
1. **Local Python/Tkinter + Copilot hybrid in 2 days** built specifically because client security banned external LLM APIs (cutting your own workflow from ~10–15 min to ~1 min).
2. **Diagnosing why the Claude PowerPoint skill burned tokens** (full-deck regeneration + screenshot loops), testing a Claude sub-skill that failed, and pivoting to a hybrid Claude-generate + Copilot-edit architecture based on billing/token mechanics.
3. **Moving UI prototyping out of React into lightweight HTML + a custom Bash/Git-worktree script** to bypass company tool restrictions and run 3 parallel agents cleanly.

### Weakest Spots & Notes Before Publishing
- **Metric hygiene:** Avoid publishing guessed `30–40%` or `10+ hours saved` figures or unreviewed/future rollout claims for the PowerPoint token experiment. Stick to verified ranges (`3–4 hrs → 30–60 min`, `10–15 min → 1 min`, `2 days`, `3 parallel worktrees`, `~20 min Azure deploy fix`).
- **AI-assisted coding ownership (`Neo4j` / `PostgreSQL` / `React`):** Be ready to explain what actually caused graph lag and what changed under the hood rather than listing deep DB expertise you didn't write manually.
- **Cut filler from resume/portfolio bullets:** Drop `#12` (thinking outside the box), `#13` (respectful/socially chill), and `#14` (office visits with no project outcome); merge `#4`, `#6`, `#8`, `#10`, `#17` into the concrete project stories.

### Interview Questions to Prep For
1. *"You said the codebase graph was super laggy and switching/optimizing around Neo4j made it smooth — what was actually causing the lag (query bottleneck, DOM rendering, layout physics), and what specifically changed in the code your AI agent wrote?"*
2. *"Walk me through the exact Azure upload-size error your PR triggered, why your local environment didn't catch it before merge, and what you changed in the deployment config so it couldn't happen again."*
3. *"You measured Claude tokens with `/usage` and asked Copilot to estimate its own tokens — how do you know the hybrid workflow actually reduced total cost and maintained brand fidelity without an automated eval or exact Copilot usage telemetry?"*
