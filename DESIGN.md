---
name: Alexander Roberge Portfolio
description: Signal Grid Schematic dark cyan and gold engineering portfolio.
colors:
  signal-cyan: "#00BCD4"
  signal-cyan-bright: "#33D6EB"
  active-gold: "#FFD700"
  gold-hover: "#FFE44D"
  ground-obsidian: "#0B0E11"
  surface-chassis: "#14191F"
  surface-raised: "#1A2028"
  ink-primary: "#E6ECEF"
  ink-strong: "#FFFFFF"
  ink-muted: "#9AA8B2"
  cyan-wire: "rgba(0, 188, 212, 0.36)"
  cyan-wire-strong: "rgba(0, 188, 212, 0.78)"
  header-bg: "rgba(11, 14, 17, 0.94)"
  backdrop-bg: "rgba(5, 7, 9, 0.85)"
typography:
  display:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "3.85rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.02em"
  title:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.01em"
  subhead:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.01em"
  body:
    fontFamily: "Work Sans, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.68
    letterSpacing: "0em"
  ui:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "0.96rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.03em"
  label:
    fontFamily: "Azeret Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.05em"
rounded:
  card: "2px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "28px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.active-gold}"
    textColor: "{colors.ground-obsidian}"
    rounded: "{rounded.card}"
    padding: "9px 18px"
  button-primary-hover:
    backgroundColor: "{colors.gold-hover}"
    textColor: "{colors.ground-obsidian}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "9px 18px"
  nav-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "7px 14px"
  nav-pill-active:
    backgroundColor: "{colors.active-gold}"
    textColor: "{colors.ground-obsidian}"
    rounded: "{rounded.card}"
    padding: "7px 14px"
  card-panel:
    backgroundColor: "{colors.surface-chassis}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "32px 36px"
---

# Design System: Alexander Roberge Portfolio

## Overview

**Creative North Star: "Signal Grid Schematic"**

This portfolio pairs a deep obsidian engineering chassis with razor-thin cyan schematic traces and active gold telemetry markers. Every module sits inside a pin-terminated frame wired from a top coordinate bus, putting real engineering work and verifiable artifacts ahead of decorative chrome.

Instead of soft rounded SaaS cards or glowing neon gradients, structure comes from strict 1px borders, square corner terminals, and crisp geometric display headings balanced by clean body prose across mobile, desktop, and print surfaces.

**Key Characteristics:**
- Dark charcoal ground with subtle stepped slate chassis surfaces
- Orthogonal 1px cyan wiring connecting the header bus, hero portrait frame, lead experience modules, and full-page scroll-scrubbed signal spine on desktop/tablet viewports
- Active gold reserved strictly for primary actions, current navigation state, and key outcome badges
- Zero horizontal overflow with fluid typography, 44px minimum touch controls, and a light-ground `@media print` export from 320px phones to 1440px desktops

## Colors

The palette anchors dark reading clarity in neutral charcoal surfaces while restricting vibrant cyan and gold to structural lines, active states, and measurable outcomes.

### Primary
- **Signal Cyan** (`#00BCD4`): Structural perimeter bus lines, orthogonal schematic connectors, square corner terminal borders, bullet markers, and interactive borders.
- **Bright Cyan** (`#33D6EB`): Inline text links, secondary subtitle accent, and skill chip labels for high contrast against dark ground surfaces.

### Secondary
- **Active Gold** (`#FFD700`): Primary action fill, active navigation highlight, outcome highlight badges, inline `<code>` accents, and keyboard `:focus-visible` outlines. Always paired with dark obsidian ink (`#0B0E11`) when used as a background fill.
- **Gold Hover** (`#FFE44D`): Hover state fill for primary action buttons.

### Neutral
- **Ground Obsidian** (`#0B0E11`): Primary page canvas, media wells, and code chip fills.
- **Surface Chassis** (`#14191F`): Main experience, project, education, bio, and dialog panel surfaces.
- **Surface Raised** (`#1A2028`): Secondary button and interactive surface fill.
- **Primary Ink** (`#E6ECEF`): Body prose, headings, and list items.
- **Strong Ink** (`#FFFFFF`): Bold technical terms inside card bullets.
- **Muted Ink** (`#9AA8B2`): Dates, media captions, and secondary metadata.

### Named Rules
**The Dark-Ink-On-Gold Rule.** Gold (`#FFD700`) carries high luminance; whenever gold fills a button, nav link, or badge, text inside it must use Ground Obsidian (`#0B0E11`), never light ink or cyan.
**The Signal Spine Rule.** On viewports wider than `768px`, a single scroll-scrubbed orthogonal cyan signal spine (`#page-circuit-svg`) descends along the left gutter of `<main>` with solder via nodes and stepped taps into each module, ending in a ground termination above Contact, backed by a 3-plane fixed parallax circuit backdrop (`#circuit-depth-stage`, far/mid/near planes translating at differential scroll speeds with traveling `#FFD700` square signal packets). Lower cards stay calm while the spine tracks reading progress and branches highlight on hover/focus. On mobile (`<= 768px`) and `prefers-reduced-motion: reduce`, smooth scroll-jacking, parallax translation, traveling packets, build-from-nothing intro sequences, and desktop reticle cursors disable automatically.

## Typography

**Display Font:** `Chakra Petch` (with `sans-serif` fallback)
**Body Font:** `Work Sans` (with `sans-serif` fallback)
**Label/Mono Font:** `Azeret Mono` (with `monospace` fallback)

**Character:** Engineered geometric display angles (`Chakra Petch`) paired with neutral, legible `Work Sans` prose and tabular `Azeret Mono` coordinate prefixes (`01 //`) and dates.

### Hierarchy
- **Display** (`700`, `clamp(2.15rem, 4.5vw, 3.85rem)`, `1.04` line-height, `-0.02em` tracking): Hero name block only.
- **Headline** (`700`, `clamp(1.85rem, 3.4vw, 2.5rem)`, `1.15` line-height, `0.02em` tracking): Major numbered section headers (`02 // Projects`, `03 // Education`, `04 // Interests`) and footer heading.
- **Title** (`700`, `clamp(1.5rem, 2.2vw, 1.85rem)`, `1.25` line-height): Individual role, institution, project, and interest titles.
- **Subhead** (`600`, `1.25rem`, `1.3` line-height): Hero subtitle, coursework subheadings, modal title, and email contact link.
- **Body** (`400`, `1.0625rem` / `17px`, `1.68` line-height, `64ch` max measure in bullets / `65ch` in hero lead): Bullet points, bio paragraphs, and descriptions.
- **UI Control** (`600`, `0.96rem`, `1.35` line-height): Navigation links, action buttons, and expanded accordion details.
- **Label** (`500`, `0.875rem`, `0.03em–0.06em` tracking, uppercase): Coordinate indices, skill chips, dates, captions, and inline buttons.

### Named Rules
**The Real-Metric Monospace Rule.** Reserve `Azeret Mono` for coordinate indices, dates, technical skill tags, and inline `<code>` tokens rather than prose paragraphs.

## Layout

Desktop layouts center inside a `1240px` container with a sticky `64px` top coordinate bus bar (`SYS // AR-01`, live scroll telemetry `%`, `Boot` replay button, and `01 Experience`–`05 Contact` links). The opening split hero places the viewfinder-framed portrait beside Alexander's title and intro, directly wired via `#page-circuit-svg` to the 2-column lead Experience grid (`01 // PwC Canada` and `02 // Rollingcards`) and down the left gutter spine into every section (`Projects`, `Education`, `Interests`, and `Contact`). Split module cards pair a wide prose column with a generous sticky `340px–460px` clickable media panel (`#evidence-modal` lightbox + concise caption) at `1.15fr : 340–460px` (`2.5rem` gap), compacting cleanly at `<= 1080px` and stacking media above prose at `<= 860px`. Below `960px`, the 2-column lead grid stacks to 1 column; below `768px`, the top nav collapses into a 44px menu toggle drawer and schematic SVG wires hide; below `480px`, hero primary CTAs stack cleanly into 1 column with zero horizontal overflow (`overflow-x: clip` on `html` and `body`). For print/PDF export, `@media print` switches tokens to white ground (`#FFFFFF`), hides navigation/decorative chrome, and formats single-column resume cards with `break-inside: avoid`.

## Elevation & Depth

Depth relies on crisp surface contrast (`#0B0E11` ground vs `#14191F` chassis cards) and 1px cyan structural borders with 7px square corner terminal nodes rather than drop shadows. Only the sticky coordinate header uses translucent `backdrop-filter: blur(8px)`, and the `<dialog>` preview modal uses a native backdrop dim (`rgba(5, 7, 9, 0.85)`).

### Named Rules
**The Zero-Shadow Rule.** Never add heavy blur shadows or hard offset block shadows (`4px 4px 0`) to cards or buttons; border brightness and surface step carry hierarchy.

## Shapes

Every element in the system—cards, media wells, skill chips, outcome badges, navigation items, and action buttons—shares crisp architectural `2px` corners anchored by corner pin terminals or L-bracket viewfinders. Interactive state is carried by color fill (`#FFD700` primary, `#1A2028` secondary with bright cyan border) and `44px` minimum target height rather than pill curvature.

## Components

### Buttons
- **Shape:** Sharp architectural `2px` radius, minimum `44px` height for touch accessibility across both primary/secondary buttons and inline links.
- **Primary:** Active Gold (`#FFD700`) fill with Ground Obsidian (`#0B0E11`) bold `Chakra Petch` text (`9px 18px` padding).
- **Hover / Focus:** Hover shifts primary fill to `#FFE44D` and secondary buttons to Signal Cyan (`#00BCD4`) with dark ink; keyboard focus uses a `2px solid #FFD700` ring with `3px` offset.
- **Secondary:** Surface Raised (`#1A2028`) fill with strong cyan border (`rgba(0, 188, 212, 0.78)`) and light ink.

### Chips
- **Style:** Ground Obsidian fill, `1px solid rgba(0, 188, 212, 0.36)` border, `2px` radius, `Azeret Mono` uppercase `0.84rem` text in Bright Cyan (`#33D6EB`).
- **State:** Each card displays its top 5–6 defining skill chips in `.tag-strip` while `#skills-matrix` holds the complete categorized inventory; outcome highlights use solid gold chips with dark ink.

### Cards / Containers
- **Corner Style:** `2px` radius with four `7px` square `.pin-node` corner terminals.
- **Background:** Surface Chassis (`#14191F`).
- **Shadow Strategy:** None; uses `1px solid rgba(0, 188, 212, 0.78)` framing.
- **Internal Padding:** `32px 36px` desktop (`21.6px` mobile).

### Navigation
- Sticky top bar (`64px` min height) carrying `SYS // AR-01` left and coordinate links right (`2px` corner radius, `aria-current="location"` on the active link); active section highlights in solid gold; below `768px`, swaps to a `44px` Menu button controlling a full-width vertical drawer.

## Do's and Don'ts

### Do:
- **Do** keep `html, body { overflow-x: clip; max-width: 100%; }` and `min-width: 0` on flex/grid containers so narrow mobile screens (`320px`) never drift or lock pinch-zoom.
- **Do** use native `<dialog>` buttons instead of hover-only popups for image previews so touch and keyboard users have equal access.
- **Do** keep `font-variant-numeric: tabular-nums` on coordinate prefixes, dates, and metric badges.

### Don't:
- **Don't** apply `box-shadow: 4px 4px 0` offset shadows or gradient text fills anywhere in the system.
- **Don't** set `user-scalable=no` or `maximum-scale=1` in the viewport meta tag.
- **Don't** allow generic anchor `:hover` rules to override button contrast (`#FFD700` text over `#00BCD4` or `#FFD700` backgrounds).
