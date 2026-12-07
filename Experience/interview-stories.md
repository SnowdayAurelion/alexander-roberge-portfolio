# Interview Stories Bank

Quick-reference STAR stories and engineering perspective notes for live interviews, mapped 1-to-1 to the portfolio bullets in [index.html](../index.html).

---

## Quick Competency Index (Live Interview Lookup)

| If They Ask About... | Use Story |
|---|---|
| Working under strict security or tooling constraints | [Story 1: Local Python GUI](#story-1-local-python-gui-under-security-constraints) |
| Moving fast / AI engineering workflow / developer tooling | [Story 2: HTML-First UI Redesign & Parallel Worktrees](#story-2-html-first-ui-redesign--parallel-git-worktree-agents) |
| Teamwork, demos, executive stakeholders, or breaking prod | [Story 3: Node Visualizer UX, Team Demo & Azure Fix](#story-3-node-visualizer-ux-team-demo--azure-fix) |
| AI cost optimization, debugging LLM failures, or tradeoffs | [Story 4: Splitting Claude Code & Copilot for PowerPoints](#story-4-claude-code-vs-copilot-powerpoint-token-split) |
| Ambiguous requirements, same-day deadlines, or accuracy | [Story 5: Multi-Workbook Excel Data Mapping](#story-5-reusable-multi-workbook-excel-mapping) |
| Initiative, spec-driven engineering, or handling pushback | [Story 6: Spec-Driven Intern Onboarding App](#story-6-spec-driven-intern-onboarding-app) |
| Coachability, receiving critical feedback, or client alignment | [Story 7: Client Verification & Mentor UI Calibration](#story-7-client-verification--mentor-ui-coachability) |
| Organization, peer enablement, and social ease | [Story 8: Obsidian System & Coworker Onboarding](#story-8-obsidian-system--coworker-onboarding) |

---

## PwC Canada — Cloud, Data, & AI Contractor Internship (May 2026 – December 2026)

### Story 1: Local Python GUI Under Security Constraints

> **Portfolio Bullet:** Cut manual PowerPoint reporting from 10–15 minutes to ~1 minute per deck with a local **Python** GUI (**Tkinter**, **python-pptx**, **JSON**, **Regex**) and **Microsoft Copilot**, built in 2 days when client security blocked external LLM APIs.

**Best For:** Constraint-driven engineering, FDE problem-solving, ownership, Python automation  
**15-Second One-Liner:** *"Client security blocked external LLM APIs on a recurring PowerPoint reporting task, so in 2 days I built a local Python/Tkinter + Copilot workflow that cut deck prep from 10–15 minutes to ~1 minute."*

#### STAR Story (90s–2min)
- **Situation:** On the client side, recurring PowerPoint reports had to be populated manually from meeting transcripts, taking ~10–15 minutes of tedious copy-pasting per deck. Client security rules banned external LLM APIs—only Microsoft Copilot was approved.
- **Task:** Build a reliable, compliant automation that could run directly in the client's locked-down environment without waiting on external API approvals.
- **Action:** I separated the AI step from the deterministic document step: I used approved Microsoft Copilot to extract transcript data into structured JSON, and in 2 days built a local Python 3.10+ desktop tool (`Tkinter` GUI + `argparse` CLI, `python-pptx`, `Regex`, `JSON`) that replaced `{{PLACEHOLDER}}` tags across text frames and table cells while preserving formatting and gracefully skipping missing fields. I prototyped internally with mock data first, then ran it locally on the client side and presented it to my manager (well received).
- **Result:** Cut per-deck reporting time from 10–15 minutes down to ~1 minute, used it repeatedly for client deliverables, and got leadership approval.

#### Engineering Perspective & Follow-Up Prep
- **Tradeoff Owned:** Chose a local desktop GUI + strict `{{PLACEHOLDER}}` templates instead of a hosted web app or direct LLM API call so zero client data left the approved boundary and edge-case missing fields wouldn't crash generation.
- **Likely Probing Questions:**
  - *"Why wasn't this adopted broadly across other teams?"* → **Honest answer:** The template-filling task was niche to that specific client reporting cadence, so its main ROI was eliminating my own recurring bottleneck and proving a compliant local pattern.
  - *"What broke or failed if a transcript didn't match your schema?"* → **Honest answer:** Unmatched placeholders were skipped gracefully rather than crashing or hallucinating content, because predictable formatting mattered more than forcing every field.

---

### Story 2: HTML-First UI Redesign & Parallel Git Worktree Agents

> **Portfolio Bullet:** Delivered a full login and dashboard UI redesign in ~15 hours by prototyping in plain **HTML** before **React** and writing a **Bash** and **Git worktree** script to run 3 parallel **Claude AI** agents in separate **VS Code** windows.

**Best For:** Developer velocity, AI-assisted engineering, tooling around restrictions, frontend iteration  
**15-Second One-Liner:** *"To avoid slow React rebuilds and blocked multi-agent tools during a FinOps UI redesign, I prototyped in standalone HTML and wrote a Bash/Git-worktree script to run 3 parallel Claude agents, finishing the full redesign in ~15 hours."*

#### STAR Story (90s–2min)
- **Situation:** An internal cloud cost-management app (FinOps) needed a complete UI refresh—login screen, dashboards, buttons, and loading states. Early on, generating every design variation directly inside React (`npm run dev`) caused slow rebuild loops and burned heavy agent tokens, while company restrictions blocked third-party multi-agent orchestration tools.
- **Task:** Explore distinct visual directions quickly and ship a cohesive, enterprise-grade redesign without wasting token budget or time.
- **Action:** First, I stopped prototyping inside React and moved exploration into lightweight standalone HTML files so agents could iterate cheaply and cleanly. Second, I wrote a custom Bash script taking a branch name parameter that created an isolated Git worktree and automatically opened a separate VS Code window. I spun up 3 parallel Claude agents on separate design directions (e.g., cloud, parallelogram, and gradient themes), expanded sub-variations on the winning direction with a live tweaks bar using the `impeccable` UI skill, and merged the final design back into React.
- **Result:** Delivered the full login and dashboard UI redesign in ~15 hours total (~3h initial misalignment + ~3h mentor calibration + ~12h aligned execution).

#### Engineering Perspective & Follow-Up Prep
- **Tradeoff Owned:** Deliberately decoupled visual prototyping (raw HTML) from production integration (React) and built a minimal Git-worktree Bash wrapper instead of fighting blocked external tools.
- **Likely Probing Questions:**
  - *"Why use Git worktrees instead of normal branches in one window?"* → **Honest answer:** Worktrees let all 3 Claude agents edit and preview files simultaneously on independent branches without stomping on each other's working tree or forcing constant branch switching.
  - *"How did you prevent parallel agents from creating messy merge conflicts?"* → **Honest answer:** They explored competing design directions in isolated branches; I only merged the winning direction back into the React app rather than merging all three.

---

### Story 3: Node Visualizer UX, Team Demo & Azure Fix

> **Portfolio Bullet:** Improved the node visualizer's user experience on a 4-person team by adding node pinning, dependency views, and image export, and recorded my part for a 2-minute team demo approved by 2 directors and a partner that led a major public-sector client to request customization.

**Best For:** Teamwork, stakeholder/executive demos, owning a production deployment mistake  
**15-Second One-Liner:** *"On a 4-person team building an internal codebase node visualizer, I shipped UX features like node pinning, dependency views, and image export—and contributed to a 2-minute demo approved by 2 directors and a partner that won a major public-sector customization request."*

#### STAR Story (90s–2min)
- **Situation:** Our 4-person team (3 interns and 1 associate lead) was extending an internal node-based codebase visualizer (HyperCode) to help non-technical clients understand large legacy applications, including realistic COBOL banking examples. The existing UI exposed noisy internal details (like raw node IDs) and lacked workflow features clients needed.
- **Task:** Make the visualizer intuitive enough for client-facing demos while collaborating safely in a multi-developer Git/PR codebase.
- **Action:** I stripped raw internal node metadata clients didn't need and implemented user-facing features including node pinning, dependency views, and image export. Along the way, one of my merged PRs broke the live Azure deployment due to an upload file-size limit in the Azure deployment config. I diagnosed the limit, fixed the Azure config in ~20 minutes, reduced repo/deployment size to prevent recurrence, and adopted local pre-push testing going forward. Finally, I recorded and voiced over my part of a 2-minute team demo.
- **Result:** The demo passed review by our associate lead, 2 directors, and a partner, and led a major public-sector client *(keep client name confidential)* to ask to continue and customize the tool with our team.

#### Engineering Perspective & Follow-Up Prep
- **Honesty Guardrail (Crucial):** Graph/database implementation changes were AI-assisted—keep your story anchored on what you personally owned: the UX features (pinning, dependency views, image export, removing noisy IDs), PR workflow, fixing the live Azure upload-size failure, and the executive/client demo.
- **Likely Probing Questions:**
  - *"Tell me about a time you broke something in production/deployment."* → Use the **Azure deploy failure** from this story! Explain: local didn't catch the Azure upload-size limit, diagnosed the deployment config error in ~20 min, trimmed deployment payload, and instituted local pre-push checks afterward.
  - *"Who was the client?"* → Keep it confidential as *"a major public-sector client."*

---

### Story 4: Claude Code vs. Copilot PowerPoint Token Split

> **Portfolio Bullet:** Split branded PowerPoint creation between **Claude Code** (initial decks) and a custom **Microsoft Copilot** agent (follow-up edits on a separate token plan) after testing showed even small slide tweaks forced Claude to rebuild the entire deck multiple times.

**Best For:** AI systems judgment, debugging agent inefficiency, cost/billing architecture tradeoffs  
**15-Second One-Liner:** *"When I noticed small slide tweaks forced our Claude Code PowerPoint skill to rebuild the entire deck ~3 times from scratch, I tested a Claude sub-skill—saw it fail—and split the workflow between Claude for initial generation and a custom Copilot agent for edits."*

#### STAR Story (90s–2min)
- **Situation:** PwC's internal Claude Code skill for branded PowerPoints produced strong initial decks, but even minor follow-up slide edits burned huge amounts of tokens.
- **Task:** Diagnose why the skill was burning tokens and design a lower-cost workflow without losing PwC brand consistency.
- **Action:** By inspecting runs and tracking Claude token usage via `/usage`, I saw that Claude re-read the whole PowerPoint, took screenshots of every slide, and regenerated the entire deck from scratch ~3 times per edit without user input. First, I tested building a dedicated editing sub-skill inside Claude—which **failed** because Claude still fell back to full-deck regeneration. So I pivoted to a two-model split: keep Claude Code for initial branded deck creation (where its template context excelled), and offload follow-up edits to a custom Microsoft Copilot agent running on a separate token/billing plan with branded template context and sketch-to-drawing support. I checked visual quality (overlapping/misaligned shapes) by eye across test runs.
- **Result:** Validated the hybrid Claude-generate + Copilot-edit workflow as the most practical cost-vs-brand-fidelity split (planned for the Cloud, Data & AI team and future intern onboarding).

#### Engineering Perspective & Follow-Up Prep
- **Honesty Guardrail:** Do not invent a `%` token savings number—Copilot lacked a native token counter (you estimated via chat prompts) and used `/usage` on Claude, and the team-wide rollout/video was still in progress. The strength of this story is **diagnosing the root cause** (full-deck regeneration + screenshot loops) and **testing + abandoning a failed hypothesis** (the Claude sub-skill).
- **Likely Probing Questions:**
  - *"How did you verify it actually saved cost without exact Copilot telemetry?"* → **Honest answer:** Measured Claude's drop directly via `/usage` (eliminating 3x full-deck rebuilds on small edits), checked Copilot's separate enterprise plan/estimates, and verified slide geometry by eye.

---

### Story 5: Reusable Multi-Workbook Excel Mapping

> **Portfolio Bullet:** Reduced multi-workbook data mapping from ~3–4 hours to 30–60 minutes on same-day deadlines by building reusable multi-sheet **Excel** lookup formulas with **Microsoft Copilot** that passed client spot-checks.

**Best For:** Delivering under tight deadlines, turning tedious manual work into reliable systems, client quality  
**15-Second One-Liner:** *"Under same-day client deadlines, I replaced 3–4 hours of error-prone manual lookups across 3+ Excel reference sheets with reusable Copilot-assisted formulas, cutting turnaround to 30–60 minutes and passing client spot-checks."*

#### STAR Story (90s–2min)
- **Situation:** Client data-mapping assignments required verifying whether fields existed across 3+ sheets of an existing database schema catalog and mapping them across interdependent workbooks under same-day deadlines. Doing this manually by copy-pasting and filtering took ~3–4 hours and risked human error.
- **Task:** Deliver accurate, complete mappings by end of day without manual copy-paste mistakes.
- **Action:** Instead of blindly prompting AI on the whole workbook, I worked through the first several complex rows manually to verify the exact lookup rules across all sheets. Once I understood the logic, I used Microsoft Copilot to build and adapt reusable multi-sheet Excel lookup formulas and custom filters—structured so I only had to swap workbook names for recurring asks.
- **Result:** Cut task time from ~3–4 hours to 30–60 minutes with higher reliability, consistently hit same-day deadlines, and passed clients' random spot-checks.

#### Engineering Perspective & Follow-Up Prep
- **Why It Matters for Engineering:** Even though the tool is Excel, the engineering habit is textbook: **verify edge cases manually first before automating**, then parameterize the solution for reuse.
- **Likely Probing Questions:**
  - *"How did you catch edge cases when automating with Copilot?"* → **Honest answer:** Solved initial complex rows by hand first to establish ground truth, then had clients spot-check entries rather than assuming formulas handled every schema variation.

---

### Story 6: Spec-Driven Intern Onboarding App

> **Portfolio Bullet:** Initiated and prototyped an **AI**-searchable intern onboarding app matching past intern and coach tips to active tasks, using spec-first **Claude** engineering with [mattpocock/skills](https://github.com/mattpocock/skills) (`/to-spec`, `/grill-me`) and refining the design from associate feedback.

**Best For:** Proactivity, spec-first AI engineering, handling critical feedback without ego, prioritization  
**15-Second One-Liner:** *"I noticed intern learnings were getting lost across scattered chats, so I prototyped a spec-first AI onboarding app using `mattpocock/skills` (`/to-spec`, `/grill-me`) and pivoted its core feature after associate pushback."*

#### STAR Story (90s–2min)
- **Situation:** New interns' practical tips and coach feedback lived scattered across private chats and got lost between cohorts instead of being searchable.
- **Task:** Self-initiate a tool to help new interns ramp up faster and retain institutional knowledge from past interns and buddies.
- **Action:** Rather than jumping straight into "vibe coding," I practiced spec-first engineering using `mattpocock/skills` (`/grill-me` to stress-test assumptions and `/to-spec` to create phased spec files with checkboxes). I built a prototype featuring buddy/intern views, tip sharing, onboarding goals, and feedback, then pitched it to my buddy and fellow interns/associates. When an associate pushed back—*"Why not just use Microsoft Teams or Excel?"*—I sharpened the product's differentiator to an **AI-searchable shared database** that automatically matched past intern and coach tips to whatever task a new intern was currently working on. Ultimately, I deliberately paused development to focus on higher-impact PwC client and team deliverables.
- **Result:** Built a validated, spec-driven prototype and sharpened my ability to defend or pivot a product idea against skeptical stakeholder feedback (and know when to pause a side project for team priorities).

#### Engineering Perspective & Follow-Up Prep
- **Tradeoff Owned:** Deliberately paused a self-initiated project once higher-impact team work took priority—shows mature judgment instead of sunk-cost attachment.
- **Likely Probing Questions:**
  - *"Why did `/grill-me` and `/to-spec` help compared to just prompting Claude directly?"* → **Honest answer:** It forced requirements, edge cases, and phased milestones onto paper before generating code, keeping the AI aligned instead of drifting into unplanned features.

---

### Story 7: Client Verification & Mentor UI Coachability

> **Portfolio Bullet:** Verified initial work with clients before completing tasks, and remained coachable by aligning with a mentor's UI vision quickly and staying on path delivering high-quality work.

**Best For:** Coachability, receiving harsh/direct feedback, client communication, working with ambiguity  
**15-Second One-Liner:** *"Early in a UI redesign, I spent hours building flashy game-like concepts my mentor rejected—I dropped them immediately, learned his enterprise design standards, and adopted the same upfront alignment habit across client work."*

#### STAR Story (90s–2min)
- **Situation:** Two parallel moments tested how I handle ambiguity and feedback: (1) on client data-mapping work with unclear nuances, and (2) on the FinOps UI redesign where my senior mentor had an abstract visual vision I initially misread.
- **Task:** Avoid wasting cycles in the wrong direction and deliver work that matched exact client and mentor standards.
- **Action:** On client tasks, I confirmed requirements upfront, spent ~20 minutes trying blockers independently before escalating, completed a few sample rows for client sign-off before finishing the full batch, and used random spot-checks to validate quality. On the UI redesign, I initially over-engineered flashy landing-page concepts—including a Wikipedia watch-mechanism clockwork grid and floating parallelograms that dropped into AI/CPU/Storage buckets on hover. When my mentor pushed back that it felt like a video game rather than a calm enterprise login/dashboard, I scrapped those drafts without ego, studied his UI workflow and reference approach (Obsidian Canvas, Dribbble, minimalist cloud/gradient visuals + a tweaks bar), and stayed tightly aligned through final execution.
- **Result:** Delivered high-quality client deliverables with minimal rework and earned my mentor's approval on a UI that "felt right."

#### Engineering Perspective & Follow-Up Prep
- **Likely Probing Questions:**
  - *"Tell me about a time you received critical feedback or had to scrap work you were proud of."* → Lead with the **floating parallelogram / clockwork UI story**! It's vivid, memorable, and proves you don't let creative attachment block shipping what the stakeholder actually needs.

---

### Story 8: Obsidian System & Coworker Onboarding

> **Portfolio Bullet:** Used **Obsidian** to build a local task and coffee-chat relationship system for managing deadlines and practitioner advice, and set it up for coworkers interested in my system.

**Best For:** Self-organization, approachability/social ease, peer enablement, managing multiple projects  
**15-Second One-Liner:** *"I ran a local Obsidian system from day one to track concurrent project deadlines and coffee-chat advice across offices—and multiple interns and associates asked me to help set up their own local workflows."*

#### STAR Story (90s–2min)
- **Situation:** Juggling multiple concurrent PwC projects, client deadlines, and networking coffee chats across Montreal (plus self-funded trips with 2 fellow interns to the Toronto and Ottawa offices) made it easy for tasks or mentor advice to fall through the cracks.
- **Task:** Keep every deadline, priority, and piece of practitioner feedback organized locally and securely without relying on external cloud tools.
- **Action:** From day one, I adapted my personal Obsidian setup into a daily-note workflow paired with a master aggregator note that pulled all active tasks and deadlines into one view. I also created linked notes for every coffee chat—capturing advice and mapping connections in Obsidian's graph view. When other interns and associates noticed how consistently organized I was and asked how it worked, I walked them through setting up their own local, secure Obsidian systems tailored to their preferences.
- **Result:** Stayed on top of multi-project deadlines throughout the 8-month internship, built strong relationships across three PwC offices, and directly helped peers adopt a more structured daily workflow.

#### Engineering Perspective & Follow-Up Prep
- **Honesty Guardrail:** Don't invent an exact headcount for how many coworkers adopted it (just say *"multiple interns and associates"*), and frame the Toronto/Ottawa coffee chats as relationship-building and learning rather than claiming direct project revenue from them.
