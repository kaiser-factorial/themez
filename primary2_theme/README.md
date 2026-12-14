# Primary2

Bauhaus primary colours on two grounds: **`primary2light`** (white paper) and **`primary2dark`** (black paper).
It is the straight-edged sibling of [Arc Dark](../dark_primary_theme/README.md): the same components, but circle, square and triangle are the only shapes. There are no curves, swept corners or sine-wave rules.

It is built for the Scatter Lab workbench, so besides every Arc Dark component it also carries the UI patterns from the app's component library (modal dialogs, pull-tab drawers, stage progress, plot grid, assistant dock and so on).

```
primary2_theme/
├── README.md
└── components/
    ├── SHOWCASE.html        every component, both grounds, with a live toggle and a contrast table
    ├── primary2-theme.css   the whole theme (tokens + ~236 classes, all prefixed p2-)
    └── primary2-theme.js    optional behaviour, no dependencies
```

The stylesheet works on its own. The script adds theme switching and the interactions that CSS cannot do (tabs, menus, dialogs, drawers, dividers).

## Use it

```html
<!-- before the stylesheet: applies the saved / OS theme before first paint, so there is no flash -->
<script>
  (function(){try{var t=localStorage.getItem('primary2-theme');
  if(t!=='primary2light'&&t!=='primary2dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'primary2dark':'primary2light'}
  document.documentElement.setAttribute('data-theme',t)}catch(e){}})();
</script>
<link rel="stylesheet" href="primary2-theme.css">
<script src="primary2-theme.js" defer></script>

<body class="theme-primary2">
  <button data-p2-theme="primary2light">Light</button>
  <button data-p2-theme="primary2dark">Dark</button>
  <button data-p2-theme-toggle>Flip</button>
</body>
```

- Theme is the `data-theme` attribute on `<html>`. It is the value `next-themes` sets with `attribute="data-theme"`, so a React app can use `ThemeProvider` with `themes={['primary2light','primary2dark']}` and skip the script.
- A nested element with its own `data-theme` is an island, so both grounds can sit side by side (the showcase does this).
- JS API: `Primary2.setTheme(name)`, `Primary2.getTheme()`, `Primary2.toggleTheme()`. A `primary2:theme` event fires on `document` after every change. The choice is kept in `localStorage` (`primary2-theme`) and falls back to the OS preference.
- Everything is prefixed `p2-` and tokens are `--p2-*`, so the stylesheet can load next to `primary-theme.css` and `dark-primary-theme.css` without collisions.

### Hue

`.p2-blue` (default), `.p2-red`, `.p2-yellow`, `.p2-green`, `.p2-grey` on any element set `--hue`, `--hue-on`, `--hue-ink` and `--hue-tint` for everything inside it. `data-tone="info|error|warning|success"` maps to the same four. Components never hard-code a colour; they spend the hue.

## Colour

| Token | Light | Dark | Role |
|---|---|---|---|
| paper | `#FAFAFA` | `#000000` | page ground |
| surface | `#FFFFFF` | `#0E0E0E` | cards, panels, inputs |
| ink / hard shadow | `#111111` | `#F5F5F0` | borders, shadows, headers |
| red | `#E6171F` | same | fill (white text 4.66:1) |
| blue | `#0045AD` | same | fill (white text 8.56:1) |
| yellow | `#FFD600` | same | fill (black text 13.4:1) |
| green | `#1A7A1A` | same | "valid" fill |
| `-ink` variants | red `#C8101A`, yellow `#7A6000` | red `#FF4D55`, blue `#4D8DFF`, green `#3BD16F` | the same hue as **text or a thin line** |

Fills never change between grounds. Text and lines do: blue `#0045AD` on black is only 2.4:1, so on dark every hue used as ink is lifted. This is why each hue has a `-ink` value.

Red is nudged from `primary_theme`'s `#EB1A26`, which gives white text only 4.46:1 (below AA). `#E6171F` gives 4.66:1 and is still the same red to the eye.

The showcase's **Tokens** section recomputes 35 foreground/background pairs (text 4.5:1, borders and focus rings 3:1) for whichever ground is showing. All 35 pass in both.

## Shape and motion

- Corners are square. Circles are used for rings, spinners, round avatars and radios; squares for marks and nodes; triangles for the `up`/`down` marks, review spinner and empty state.
- Borders are 3px (`--p2-bw`) or 2px (`--p2-bw-sm`). Shadows are hard offsets (`3 / 5 / 8px`) in the ink colour.
- Type is Courier Prime throughout, with Courier New as the fallback.
- Motion is stepped (`steps()`), never eased, and every animation stops under `prefers-reduced-motion`.

## Components

Grouped as in the showcase; every class below is demonstrated there.

| Group | Classes |
|---|---|
| **Marks** | `p2-dot` `p2-sq` `p2-tri` `p2-up` `p2-down` `p2-sep` · rules `p2-rule` `-hue` `-dash` `-hatch` `-step` `p2-spectrum` · `p2-ring` `-sm` `p2-rings` · `p2-tally` |
| **Buttons** | `p2-btn` `-outline` `-sm` `-quiet` `-danger` `p2-commit` `p2-wipe` · `p2-split` `-toggle` · `p2-icon-btn` `p2-close` · `p2-action` · `p2-choice` `p2-choices` · `p2-btn-row` |
| **Labels** | `p2-badge` `-solid` · `p2-chip` `-x` · `p2-kbd` · `p2-tip` · `p2-infotip` `-btn` `-pop` · `p2-avatar` `-xs` `-round` `p2-avatars` |
| **Forms** | `p2-field` `-grid` · `p2-label` `p2-help` `p2-error` · `p2-input` `-sm` · `p2-textarea` · `p2-select` · `p2-check` · `p2-radio` · `p2-fieldset` · `p2-switch` · `p2-range` · `p2-stepper` · `p2-search` · `p2-drop` |
| **Surfaces** | `p2-card` `-hued` `-flat` `-bare` `-title` · `p2-panel` `-head` `-body` · `p2-stat` `p2-stats` · `p2-alert` · `p2-banner` · `p2-toast` `-stack` · `p2-dialog` `-head` `-body` `-foot` `-tabs` · `p2-scrim` `-fixed` · `p2-sheet` `-fixed` · `p2-drawer` `-tab` `-panel` · `p2-grip` · `p2-divider` · `p2-plot-grid` `p2-pane` |
| **Data** | `p2-table` `-wrap` `-dense` `-plain` `-zebra` · `p2-num` · `p2-progress` `-row` `-label` `-sm` `-striped` `-fill` · `p2-steps` · `p2-cal` · `p2-fit` · `p2-dl` · `p2-chart` `p2-legend` |
| **Navigation** | `p2-tabs` `p2-tab` · `p2-seg` · `p2-acc` · `p2-crumbs` · `p2-nav` · `p2-menu` · `p2-tree` · `p2-pages` `p2-page` |
| **Activity** | `p2-spin` · `p2-wave-tri` · `p2-pulse` · `p2-skel` `-sq` `-circle` · `p2-empty` |
| **Conversation** | `p2-sequence` (spines `p2-spine-inset` `-dashed` `-hued`) · `p2-transcript` `p2-msg` `p2-bubble` `p2-event` `p2-composer` · `p2-assistant` `p2-guide` `p2-glow` `p2-rate` `p2-advice` |

### Behaviour hooks (`primary2-theme.js`)

| Attribute | Does |
|---|---|
| `data-p2-theme="primary2dark"` / `data-p2-theme-toggle` | set / flip the theme |
| `data-p2-open="#id"` / `data-p2-close` | open or close a `<dialog>`, `.p2-scrim`, `.p2-sheet`; close also dismisses a `.p2-banner` |
| `role="tab"` inside `.p2-tabs` | selection, arrow-key roving |
| `data-p2-single="aria-pressed"` (or `aria-selected`, `aria-checked`, `aria-current`) | single-choice group; `data-p2-skip` excludes a button |
| `data-p2-toggle` | toggles `aria-pressed` |
| `data-p2-menu` | overflow menu: arrows, Enter, Esc |
| `.p2-divider[data-p2-resizes="#el"]` | pointer-drag and arrow-key resize |
| `.p2-grip[role=slider]` | drags or arrow-keys a pull-tab drawer along its edge |
| `Esc` | closes the topmost layer, menu or pinned tip |

## Arc Dark → Primary2

All 133 `dp-` classes in Arc Dark have a `p2-` counterpart of the same name, except these, which change on purpose:

| Arc Dark | Primary2 |
|---|---|
| `dp-wave`, `dp-wave-spectrum` (sine-wave rules) | `p2-rule` `-hue` `-dash` `-hatch` `-step`, `p2-spectrum` |
| `dp-cut`, `--dp-cut-*` (swept corners) | none: corners are square |
| `dp-sequence` arc spine | straight spine: `p2-spine-inset`, `-dashed`, `-hued` |
| `dp-hued` | `p2-card-hued`, `p2-spine-hued` |
| `dp-ring-full` | `p2-ring` with `--pct:100` |
| `dp-r` (right-aligned cell) | `p2-num` |

## From the app's component library

These do not exist in Arc Dark. They come from the Scatter Lab components and are built from the same parts:
modal dialog with a hued header, close chip, tabs and section titles · consent gate · info tooltip · choice and action buttons · resize divider · Notes/View pull-tab drawers with a grip · stage progress with an indeterminate state · toasts · fit-summary readout · dense dataset-split form · fieldset radios · plot grid with 1–4 panes · assistant dock with guide callout, glow, rating and advice · computation-inspector sheet · SVG histogram.

## Using it in the app

Primary2 replaces the app's `primary` and `terminal` themes with `primary2light` and `primary2dark`. The app's components are Tailwind and read variables such as `--card`, `--border`, `--input`, `--foreground`, `--background`, `--primary` and `--p-blue|yellow|red`. Primary2 does not define those names, so dropping the stylesheet in does not recolour those components by itself; it needs a small bridge that maps them onto `--p2-*` for each `data-theme`. That bridge is not included here.

## Verification and known limits

- Rendered in Chromium in both grounds: no console errors, no horizontal overflow at 1200px, 35/35 contrast pairs pass in each.
- Interactions exercised: theme toggle and persistence, native dialog, scoped consent and sheet, tabs, menu, infotip, drawers, grip, divider (keyboard and drag), composer, live progress, pane switching, range, stepper, toasts, banner dismiss.
- Screenshots used the Courier New fallback, because the sandbox could not fetch Courier Prime from Google Fonts. Glyph widths differ slightly, so check line wraps in a real browser.
- Not tested: Safari and Firefox, touch input, screen readers. Roles and labels are in place, but no assistive-technology run was done.
