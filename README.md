# ◩ Themez — Component Library

**🌐 Live Site:** [https://kaiser-factorial.github.io/themez/](https://kaiser-factorial.github.io/themez/)

Portable design systems. Zero dependencies. Pure HTML/CSS.

---

## 🎨 [Primary Theme](primary_theme/components/SHOWCASE.html) — Bauhaus / CatchFall

| | |
|---|---|
| **Inspiration** | CatchFall game (SKETCH.js), Bauhaus design |
| **Colors** | Red `#EB1A26` · Blue `#0045AD` · Yellow `#FFD600` · Black `#111111` |
| **Style** | Sharp corners, thick 3px borders, hard offset shadows, geometric patterns |
| **Components** | 16 — Alert, Badge, Button, Spinner, Progress, Timeline, Dialogue, and more |
| **Docs** | [README](primary_theme/README.md) · [Theme Guide](primary_theme/THEME_GUIDE.md) · [Component Strategy](primary_theme/COMPONENT_STRATEGY.md) |

## 🖥️ [Cyber Theme](cyber_theme/components/SHOWCASE.html) — Terminal / Brain.vat

| | |
|---|---|
| **Inspiration** | brain.vat, CCRU component library, terminal aesthetic |
| **Colors** | Neon Green `#00ff41` · Blood Red `#E63946` · Cyan `#03A6A1` · Orange `#FF9D23` |
| **Style** | Dark background, neon glow, monospace, CRT scanlines |
| **Components** | 14 — Alert, Badge, Button, Spinner, Progress, Timeline, Dialogue, and more |
| **Docs** | [README](cyber_theme/README.md) · [Theme Guide](cyber_theme/THEME_GUIDE.md) · [Component Strategy](cyber_theme/COMPONENT_STRATEGY.md) |

## 🌑 [Dark Primary Theme](dark_primary_theme/components/SHOWCASE.html) — Curvature as Structure

| | |
|---|---|
| **Inspiration** | Primary theme, inverted — "line, not ink" |
| **Colors** | Blue `#5B93FF` · Red `#FF5A62` · Yellow `#FFD600` · Green `#3BD16F` on `#0A0A0A` |
| **Style** | 1px hued lines, one swept corner, sinusoid rules, rings for progress, Space Grotesk |
| **Components** | 40+ — buttons, stats, sequence, transcript, forms, table, tabs, menus, calendar, activity, and more |
| **Docs** | [README](dark_primary_theme/README.md) · [Class reference](dark_primary_theme/components/REFERENCE.html) |

## ◧ [Primary2 Theme](primary2_theme/components/SHOWCASE.html) — Primary, Straight, Two Grounds

| | |
|---|---|
| **Inspiration** | Primary theme colours on Dark Primary's component set, plus patterns from the Scatter Lab workbench |
| **Colors** | Red `#E6171F` · Blue `#0045AD` · Yellow `#FFD600` · Green `#1A7A1A` on paper `#FAFAFA` (`primary2light`) or `#000000` (`primary2dark`) |
| **Style** | Light/dark toggle, circle · square · triangle only, 3px ink borders, hard shadows, stepped motion, Courier Prime |
| **Components** | Every Dark Primary component, plus dialogs, pull-tab drawers, stage progress, plot grid and assistant dock |
| **Docs** | [README](primary2_theme/README.md) |

---

## Quick Start

Each theme is a single CSS file. Just include it and use the class names:

```html
<link rel="stylesheet" href="primary_theme/components/primary-theme.css">
<body class="theme-primary">
  <button class="btn">Primary Action</button>
  <button class="btn btn-red">Danger</button>
  <span class="badge badge-solid-blue">Active</span>
</body>
```

## Design Languages

**Primary Theme** follows Bauhaus principles — primary colors only, geometric purity, functional minimalism, hard shadows, no rounded corners.

**Cyber Theme** follows terminal/hacker aesthetic — deep black backgrounds, neon green glow, monospace throughout, CRT scanline effects.

**Primary2 Theme** keeps Primary's flat primary-colour fills and hard shadows, drops every curve, and ships as a pair: `primary2light` and `primary2dark`, switched by `data-theme`.

---

## Contributing

Work on a branch and open a pull request — don't push directly to `main`. Every push to `main` rebuilds and deploys the live site (`.github/workflows/deploy.yml`), so `main` should only move by merging a reviewed branch.

```bash
git switch -c my-change
# …commit…
git push -u origin my-change   # then open a PR into main
```

---

*Built by Kaiser Factorial · [github.com/kaiser-factorial/themez](https://github.com/kaiser-factorial/themez)*
Deploy trigger Wed Jun 17 03:20:36 PDT 2026
