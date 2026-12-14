# Dark Primary Theme — Curvature as Structure

The dark, curved descendant of [primary_theme](../primary_theme/README.md). On paper the 3px black border was the structure and colour was the accent; on black there is no ink to spend, so **the 1px line itself takes the colour**. Each surface is drawn in one hue — blue for state, red for loss, yellow for review, green for valid — and the colour is the only thing holding the box together.

- **Live canvas:** [components/SHOWCASE.html](components/SHOWCASE.html) — the original design canvas ("Arc Dark"), fully interactive
- **Class reference:** [components/REFERENCE.html](components/REFERENCE.html) — every component built from the stylesheet alone

## Design rules

| | |
|---|---|
| **Ground / surface** | `#0A0A0A` / `#0F0F0F`, raised `#141414` |
| **Hues** (mark · line · tint) | Blue `#5B93FF` · `#3F6BC4` · `#0E1017` — Red `#FF5A62` · `#A8333B` · `#150E0F` — Yellow `#FFD600` · `#A8901A` · `#14110A` — Green `#3BD16F` · `#2A8C4A` · `#0B1210` |
| **Text** | `#F4F1E8` strong · `#E8E4DA` body · `#A9A49A` secondary · `#8C877C` muted |
| **Lines** | 1px, in the role's hue. Dividers drop to `#1F1E1B` — on black a coloured rule would outshout the boxes |
| **Shape** | Three corners stay sharp, one sweeps. Buttons cut `0 13 0 13`; cards sweep only the bottom-left |
| **Motion** | Hover *re-cuts* the shape (the cut flips diagonally) instead of rounding it. Same gesture on buttons, checkboxes, switches, the slider knob |
| **Type** | Space Grotesk throughout |
| **Curvature** | Rules become sinusoids, progress becomes rings, the sequence spine is an arc |

## Quick start

```html
<link rel="stylesheet" href="dark_primary_theme/components/dark-primary-theme.css">
<body class="theme-dark-primary">
  <button class="dp-btn">Commit</button>
  <button class="dp-btn dp-btn-outline dp-yellow">Preview</button>
  <button class="dp-btn-danger dp-wipe"><span>Discard</span></button>
  <span class="dp-badge dp-green">Valid</span>
  <div class="dp-alert dp-red">
    <div class="dp-alert-title">142 rows dropped</div>
    <div class="dp-alert-body">Schema mismatch on the third column.</div>
  </div>
</body>
```

Every class is prefixed `dp-`, so it can sit alongside `primary-theme.css` without collisions. A hue modifier (`.dp-blue`, `.dp-red`, `.dp-yellow`, `.dp-green`, `.dp-grey`) sets `--hue`, `--hue-line` and `--hue-tint` for whatever it's on and everything inside it. Blue is the default.

## Components

| Group | Classes |
|---|---|
| Buttons | `.dp-btn`, `.dp-btn-outline`, `.dp-btn-sm`, `.dp-btn-quiet` (D3), `.dp-btn-danger` (D4), `+ .dp-commit` (D5), `+ .dp-wipe` (D6), `.dp-split`, `.dp-icon-btn`, `.dp-close` |
| Marks | `.dp-wave` (tiling mask), `.dp-wave-spectrum`, `.dp-ring` (`--pct`), `.dp-ring-sm`, `.dp-dot` |
| Surfaces | `.dp-card`, `.dp-panel`, `.dp-stat`, `.dp-alert`, `.dp-banner`, `.dp-toast`, `.dp-dialog` (works on `<dialog>`) |
| Sequence & talk | `.dp-sequence > .dp-step` (CSS-only arc spine), `.dp-msg`, `.dp-msg-right`, `.dp-bubble`, `.dp-event`, `.dp-composer`, `.dp-avatar(s)` |
| Labels | `.dp-badge`, `.dp-badge-solid`, `.dp-chip`, `.dp-kbd`, `.dp-tip[data-tip]` |
| Forms | `.dp-input`, `.dp-textarea`, `.dp-select`, `.dp-check`, `.dp-radio`, `.dp-switch`, `.dp-range` (`--pct`), `.dp-stepper`, `.dp-search`, `.dp-drop` |
| Data | `.dp-table-wrap`/`.dp-table`, `.dp-progress` (`--pct`), `.dp-steps`, `.dp-cal` |
| Navigation | `.dp-tabs`/`.dp-tab`, `.dp-seg`, `.dp-acc` (`<details>`), `.dp-tree` (`<details>`), `.dp-crumbs`, `.dp-nav`, `.dp-menu`, `.dp-pages` |
| Activity | `.dp-spin`, `.dp-tri`, `.dp-pulse`, `.dp-skel`, `.dp-empty` |

State is driven by native attributes where one exists — `:checked`, `[open]`, `[aria-selected]`, `[aria-pressed]`, `[aria-current]`, `[aria-invalid]`, `[aria-sort]` — so the stylesheet needs no JavaScript.

## What the stylesheet doesn't reproduce

The canvas (SHOWCASE) is the source of truth; the stylesheet is a faithful but simplified port:

- **Sequence spine** — the canvas measures node positions in JS and draws true circular arcs; the CSS version draws one elliptical bow per gap. Same idea, slightly different curve.
- **Running spinner** — dashed SVG circles in the canvas, two-sided border arcs in CSS.
- **Count marks** — the tally (groups of five) is canvas-only; the ring-per-ten variant is in the CSS.
- **Live progress** whose colour travels yellow → green is JS in the canvas; in CSS set the hue yourself.
- **Range fill** in Chromium/WebKit needs `--pct` kept in sync with the value (`oninput="this.style.setProperty('--pct', this.value)"`); Firefox fills natively.

## About SHOWCASE.html

It's a design-canvas file (`<x-dc>` template + `support.js` runtime) exported from the design project. It renders as-is on GitHub Pages, but `support.js` loads React 18 from unpkg at runtime — it's the one page in this repo that isn't dependency-free. Keep `support.js` next to it.

## File structure

```
dark_primary_theme/
├── components/
│   ├── dark-primary-theme.css  ← tokens + all components
│   ├── REFERENCE.html          ← static class reference (no runtime)
│   ├── SHOWCASE.html           ← original interactive canvas ("Arc Dark")
│   └── support.js              ← canvas runtime for SHOWCASE.html
└── README.md
```
