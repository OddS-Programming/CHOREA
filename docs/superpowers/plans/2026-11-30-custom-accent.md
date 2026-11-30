# Custom Accent Color Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a fourth accent choice with an in-app HSV color wheel while keeping green, burgundy, and turquoise as presets.

**Architecture:** A canvas wheel and brightness slider drive HSV values in vanilla JS. The resulting hex is stored in settings and applied as inline CSS variables; presets keep their existing CSS blocks.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Python HTTP server, SQLite settings.

**Spec:** `docs/superpowers/specs/2026-11-30-custom-accent-design.md`

## Global Constraints

- No new dependencies or build step.
- Russian UI copy; English code and comments.
- Presets keep their current colors: green `#22c55e`, burgundy `#a42342`, turquoise `#0a9fc4`.
- Custom fallback color: `#0a9fc4`.
- Settings keys: `ui.accent`, `ui.accentCustom`.
- Custom variables: `--accent`, `--accent-soft` at 16% alpha, `--accent-glow` at 40% alpha, `--on-accent`.
- Play icon contrast target: choose between `#041a20` and `#ffffff` by WCAG relative luminance.

## Review Focus

- Invalid or partial HEX input must not write empty or `NaN` CSS values.
- Pointer drags outside the wheel must clamp to the rim, not produce out-of-range saturation.
- Switching from custom back to a preset must remove inline variables.
- A stored custom accent must survive reload and apply before Settings opens.
- Low brightness must not make the play icon unreadable.

---

### Task 1: Markup and picker shell

**Files:**
- Modify: `src/choreia/web/index.html` (accent block, around line 231)
- Modify: `src/choreia/web/css/app.css` (theme choices, around line 1142)

**Interfaces:**
- Produces: `#accent-choices [data-accent="custom"]`, `#accent-picker`, `#accent-wheel`, `#accent-wheel-handle`, `#accent-value`, `#accent-hex`, `#accent-preview`, `#accent-custom-swatch`.

- [x] **Step 1: Add the custom button and hidden picker markup**

Add after the turquoise button:

```html
<button type="button" class="theme-choice" data-accent="custom">
  <span class="swatch swatch-custom" id="accent-custom-swatch"></span>Свой цвет
</button>
```

Add after `#accent-choices`:

```html
<div class="accent-picker" id="accent-picker" hidden>
  <div class="accent-wheel-wrap">
    <canvas id="accent-wheel" width="240" height="240" aria-label="Цветовой круг"></canvas>
    <span class="accent-handle" id="accent-wheel-handle"></span>
  </div>
  <div class="accent-side">
    <span class="accent-preview" id="accent-preview"></span>
    <label class="accent-field">HEX
      <input class="settings-input" id="accent-hex" maxlength="7" spellcheck="false" autocomplete="off">
    </label>
    <label class="accent-field">Яркость
      <input class="accent-slider" id="accent-value" type="range" min="10" max="100" value="100">
    </label>
  </div>
</div>
```

- [x] **Step 2: Add the shell styles**

Style `.accent-picker` as an inline panel under the choices, a 180×180 wheel,
a circular handle, a preview dot, and a full-width HEX field. The panel must
use `[hidden]` from the global rule, so no extra display override.

- [x] **Step 3: Verify the shell**

Run the dev server, open Settings, and evaluate:

```js
({
  button: !!document.querySelector('[data-accent="custom"]'),
  picker: !!document.getElementById('accent-picker'),
  hidden: document.getElementById('accent-picker').hidden,
})
```

Expected: all true, `hidden` is true.

- [x] **Step 4: Commit**

```bash
git add src/choreia/web/index.html src/choreia/web/css/app.css
git commit -m "Add the custom accent picker shell"
```

---

### Task 2: Color math, custom theming, and persistence

**Files:**
- Modify: `src/choreia/web/js/app.js` (state near line 26, element refs near line 152, settings near line 1960, preferences near line 2460)

**Interfaces:**
- Produces: `hexToRgb(hex) -> [r,g,b] | null`, `rgbToHex(r,g,b) -> "#rrggbb"`, `rgbToHsv(r,g,b) -> {h,s,v}`, `hsvToRgb(h,s,v) -> [r,g,b]`, `contrastRatio(a,b) -> number`, `customAccentVars(hex) -> Record<string,string>`, `applyCustomAccent(hex)`.
- State: `state.accentCustom` string, default `#0a9fc4`.

- [x] **Step 1: Write the failing browser check**

Before implementation, evaluate:

```js
(() => {
  state.accent = 'custom';
  state.accentCustom = '#ff6600';
  applyTheme();
  return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
})()
```

Expected: empty or not `#ff6600` (the helper does not exist yet).

- [x] **Step 2: Implement the color helpers**

Add them near `applyTheme`. Use standard HSV formulas; `hexToRgb` accepts
`#rgb`, `#rrggbb`, with or without `#`, and returns `null` otherwise.
`contrastRatio` uses WCAG relative luminance.

- [x] **Step 3: Extend `applyTheme`**

When `state.accent === 'custom'`, call `applyCustomAccent(state.accentCustom)`
and set `--on-accent` via `customAccentVars`. Otherwise remove the four
inline properties. Keep the existing active-button loop; it already works
for `custom`.

- [x] **Step 4: Load and save preferences**

In `loadPreferences`, read `ui.accentCustom` into `state.accentCustom`.
In `applyTheme`, update `#accent-custom-swatch` background to the custom
color. A missing or invalid stored value falls back to `#0a9fc4`.

- [x] **Step 5: Verify and commit**

Repeat the failing check; expect `#ff6600`. Reload after persisting and
confirm the value returns. Run `node --check src/choreia/web/js/app.js`.

```bash
git add src/choreia/web/js/app.js
git commit -m "Apply and persist a custom accent color"
```

---

### Task 3: Wheel, brightness, and HEX interaction

**Files:**
- Modify: `src/choreia/web/js/app.js` (settings functions and listeners near lines 1960 and 2930)

**Interfaces:**
- Consumes: `hsvToRgb`, `rgbToHsv`, `hexToRgb`, `rgbToHex`, `applyCustomAccent`.
- Produces: `drawAccentWheel()`, `syncAccentPicker()`, `selectCustomAccent()`, `saveAccentSoon()`.

- [x] **Step 1: Write the failing interaction check**

Open Settings, click `[data-accent="custom"]`, then evaluate:

```js
({
  open: !document.getElementById('accent-picker').hidden,
  accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
  hex: document.getElementById('accent-hex').value,
})
```

Expected: `open` is true, accent is a hex, hex is non-empty.

- [x] **Step 2: Implement wheel drawing and pointer input**

Draw a 240×240 HSV disk for the current value; transparent outside the
radius. `pointerdown` sets capture and picks; `pointermove` while captured
picks; `pointerup` releases and saves. Clamp saturation to 1 and normalize
hue to 0–360. Position the handle at the hue/saturation point.

- [x] **Step 3: Wire brightness and HEX**

Brightness input redraws the wheel and updates the hex live. HEX input
accepts 3 or 6 digits with an optional `#`; valid values update HSV and
apply. Invalid partial input is ignored until valid. Normalize on blur.
Use a 200 ms debounce for `savePreference`.

- [x] **Step 4: Wire the custom button and preset collapse**

Clicking `custom` initializes from the current accent if no custom value
exists, opens the picker, and applies the color. Clicking a preset closes
the picker. Keep the active state in sync.

- [x] **Step 5: Verify interactions**

Check: drag to the rim, click the center, type `#f60`, slide brightness to
20 and back to 100, switch to green and back to custom. Confirm CSS values,
saved preferences, and play-icon contrast. Run `node --check`.

- [x] **Step 6: Commit**

```bash
git add src/choreia/web/js/app.js src/choreia/web/css/app.css
git commit -m "Add the HSV wheel, brightness, and HEX controls"
```

---

### Task 4: Documentation and release

**Files:**
- Modify: `README.md` (settings paragraph and roadmap theme line)
- Modify: `src/choreia/__init__.py`

- [x] **Step 1: Update README**

Mention the custom accent and that the three existing accents are presets.

- [x] **Step 2: Run the full checks**

```bash
node --check src/choreia/web/js/app.js
.venv/Scripts/python.exe -m pytest
```

Expected: 176 passed.

- [x] **Step 3: Bump, build, and release**

Bump `__version__` to `1.2.9`, build with the standard PyInstaller command,
zip `dist/Choreia`, tag `v1.2.9`, and publish `Choreia-1.2.9-win64.zip` plus
`install.ps1`. Install locally and compare the exe hashes.

- [x] **Step 4: Commit**

```bash
git add README.md src/choreia/__init__.py
git commit -m "Document the custom accent and release 1.2.9"
```
