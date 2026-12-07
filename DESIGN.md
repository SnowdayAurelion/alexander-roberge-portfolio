---
name: Alexander Roberge Portfolio
description: Signal Grid Schematic dark cyan and gold engineering portfolio.
colors:
  signal-cyan: "#00BCD4"
  signal-cyan-bright: "#33D6EB"
  active-gold: "#FFD700"
  ground-obsidian: "#0B0E11"
  surface-chassis: "#14191F"
  surface-raised: "#1A2028"
  ink-primary: "#E6ECEF"
  ink-strong: "#FFFFFF"
  ink-muted: "#9AA8B2"
  cyan-wire: "rgba(0, 188, 212, 0.36)"
  cyan-wire-strong: "rgba(0, 188, 212, 0.78)"
typography:
  display:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.02em"
  title:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.01em"
  body:
    fontFamily: "Work Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "Azeret Mono, monospace"
    fontSize: "0.84rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.05em"
rounded:
  card: "2px"
  pill: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "28px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.active-gold}"
    textColor: "{colors.ground-obsidian}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  button-primary-hover:
    backgroundColor: "#FFE44D"
    textColor: "{colors.ground-obsidian}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  nav-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  nav-pill-active:
    backgroundColor: "{colors.active-gold}"
    textColor: "{colors.ground-obsidian}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  card-panel:
    backgroundColor: "{colors.surface-chassis}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.card}"
    padding: "28px"
---

# Design System: Alexander Roberge Portfolio

## Overview

**Creative North Star: "Signal Grid Schematic"**

This portfolio pairs a deep obsidian engineering chassis with razor-thin cyan schematic traces and active gold telemetry markers. Every module sits inside a pin-terminated frame wired from a top coordinate bus, putting real engineering work and verifiable artifacts ahead of decorative chrome.

Instead of soft rounded SaaS cards or glowing neon gradients, structure comes from strict 1px borders, square corner terminals, and crisp geometric display headings balanced by clean body prose across mobile and desktop screens.

**Key Characteristics:**
- Dark charcoal ground with subtle stepped slate chassis surfaces
- Orthogonal 1px cyan wiring connecting the header bus, hero portrait frame, and lead experience modules
- Active gold reserved strictly for primary actions, current navigation state, and key outcome badges
- Zero horizontal overflow with fluid typography and touch-safe controls from 320px phones to 1440px desktops

## Colors

The palette anchors dark reading clarity in neutral charcoal surfaces while restricting vibrant cyan and gold to structural lines, active states, and measurable outcomes.

### Primary
- **Signal Cyan** (`#00BCD4`): Structural perimeter bus lines, orthogonal schematic connectors, square corner terminal borders, bullet markers, and interactive borders.
- **Bright Cyan** (`#33D6EB`): Inline text links, secondary subtitle accent, and skill chip labels for high contrast against dark ground surfaces.

### Secondary
- **Active Gold** (`#FFD700`): Primary action fill, active navigation pill, outcome highlight badges, inline `<code>` accents, and keyboard `:focus-visible` outlines. Always paired with dark obsidian ink (`#0B0E11`) when used as a background fill.

### Neutral
- **Ground Obsidian** (`#0B0E11`): Primary page canvas, media wells, and code chip fills.
- **Surface Chassis** (`#14191F`): Main experience, education, project, bio, and dialog panel surfaces.
- **Surface Raised** (`#1A2028`): Secondary button and interactive surface fill.
- **Primary Ink** (`#E6ECEF`): Body prose, headings, and list items.
- **Muted Ink** (`#9AA8B2`): Dates, media captions, and secondary metadata.

### Named Rules
**The Dark-Ink-On-Gold Rule.** Gold (`#FFD700`) carries high luminance; whenever gold fills a pill, button, or badge, text inside it must use Ground Obsidian (`#0B0E11`), never light ink or cyan.
**The Trace Restraint Rule.** Orthogonal cyan traces wire only the opening coordinate bus, hero frame, and lead experience modules on viewports wider than 768px so lower sections stay calm and scannable.

## Typography

**Display Font:** `Chakra Petch` (with `sans-serif` fallback)
**Body Font:** `Work Sans` (with `sans-serif` fallback)
**Label/Mono Font:** `Azeret Mono` (with `monospace` fallback)

**Character:** Engineered geometric display angles (`Chakra Petch`) paired with neutral, legible `Work Sans` prose and tabular `Azeret Mono` coordinate prefixes (`01 //`) and dates.

### Hierarchy
- **Display** (`700`, `clamp(2.35rem, 4.5vw, 3.75rem)`, `1.04` line-height, `-0.02em` tracking): Hero name block only.
- **Headline** (`700`, `clamp(1.75rem, 3.4vw, 2.4rem)`, `1.15` line-height, `0.02em` tracking): Major numbered section headers (`02 // Education`, `03 // Projects`, `04 // Interests`).
- **Title** (`700`, `clamp(1.45rem, 2.2vw, 1.75rem)`, `1.25` line-height): Individual role, institution, project, and interest titles.
- **Body** (`400`, `1rem` / `16px`, `1.62` line-height, `65–72ch` max measure): Bullet points, bio paragraphs, and descriptions.
- **Label** (`500`, `0.76rem–0.85rem`, `0.03em–0.06em` tracking, uppercase): Coordinate indices, skill chips, dates, and action controls.

### Named Rules
**The Real-Metric Monospace Rule.** Reserve `Azeret Mono` for coordinate indices, dates, technical skill tags, and inline `<code>` tokens rather than prose paragraphs.

## Layout

Desktop layouts center inside a `1240px` container with a sticky `64px` top coordinate bus bar. The opening split hero places the viewfinder-framed portrait beside Alexander's title and intro, directly wired to a 2-column lead Experience grid (`01 // PwC Canada` and `02 // Rollingcards`). Below `960px`, the 2-column lead grid stacks to 1 column; below `768px`, the top nav collapses into a 44px menu toggle drawer, media panels move above card bullets, and schematic SVG wires hide to keep mobile layouts clean with zero horizontal overflow (`overflow-x: clip` on `html` and `body`).

## Elevation & Depth

Depth relies on crisp surface contrast (`#0B0E11` ground vs `#14191F` chassis cards) and 1px cyan structural borders with 7px square corner terminal nodes rather than drop shadows. Only the sticky coordinate header uses translucent `backdrop-filter: blur(8px)`, and the `<dialog>` preview modal uses a native backdrop dim (`rgba(5, 7, 9, 0.85)`).

### Named Rules
**The Zero-Shadow Rule.** Never add heavy blur shadows or hard offset block shadows (`4px 4px 0`) to cards or buttons; border brightness and surface step carry hierarchy.

## Shapes

Cards, media wells, skill chips, and outcome badges use sharp architectural corners (`2px` radius) anchored by corner pin terminals or L-bracket viewfinders. Pill geometry (`999px` radius) is reserved exclusively for clickable navigation items and action buttons so interactive controls separate cleanly from static containers.

## Components

### Buttons
- **Shape:** Full pill (`999px` radius), minimum `44px` height for touch accessibility.
- **Primary:** Active Gold (`#FFD700`) fill with Ground Obsidian (`#0B0E11`) bold `Chakra Petch` text (`9px 18px` padding).
- **Hover / Focus:** Hover shifts primary fill to `#FFE44D` and secondary buttons to Signal Cyan (`#00BCD4`) with dark ink; keyboard focus uses a `2px solid #FFD700` ring with `3px` offset.
- **Secondary:** Surface Raised (`#1A2028`) fill with strong cyan border (`rgba(0, 188, 212, 0.78)`) and light ink.

### Chips
- **Style:** Ground Obsidian fill, `1px solid rgba(0, 188, 212, 0.36)` border, `2px` radius, `Azeret Mono` uppercase `0.76rem` text in Bright Cyan (`#33D6EB`).
- **State:** Static skill tags sit in `.tag-strip` at the bottom of cards; outcome highlights use solid gold chips with dark ink.

### Cards / Containers
- **Corner Style:** `2px` radius with four `7px` square `.pin-node` corner terminals.
- **Background:** Surface Chassis (`#14191F`).
- **Shadow Strategy:** None; uses `1px solid rgba(0, 188, 212, 0.78)` framing.
- **Internal Padding:** `28px` desktop (`20px` mobile).

### Navigation
- Sticky top bar (`64px` min height) carrying `SYS // AR-01` left and coordinate links right; active section highlights in solid gold pill; below `768px`, swaps to a `44px` Menu button controlling a full-width vertical drawer.

## Do's and Don'ts

### Do:
- **Do** keep `html, body { overflow-x: clip; max-width: 100%; }` and `min-width: 0` on flex/grid containers so narrow mobile screens (`320px`) never drift or lock pinch-zoom.
- **Do** use native `<dialog>` buttons instead of hover-only popups for image previews so touch and keyboard users have equal access.
- **Do** keep `font-variant-numeric: tabular-nums` on coordinate prefixes, dates, and metric badges.

### Don't:
- **Don't** apply `box-shadow: 4px 4px 0` offset shadows or gradient text fills anywhere in the system.
- **Don't** set `user-scalable=no` or `maximum-scale=1` in the viewport meta tag.
- **Don't** allow generic anchor `:hover` rules to override button contrast (`#FFD700` text over `#00BCD4` or `#FFD700` backgrounds).
