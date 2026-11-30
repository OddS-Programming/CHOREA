# Custom accent color — design

## Intent

Let the user pick any accent color without editing CSS, while keeping the
three prepared accents as one-click choices.

## Goals

- Presets stay: green, burgundy, turquoise.
- A fourth choice, «Свой цвет», opens an inline HSV picker in Settings.
- The picker has a hue/saturation wheel, a brightness slider, a HEX field,
  and a live preview. Changes apply immediately.
- The choice survives restarts.
- Custom color works on the blue, black, and white bases.
- The play icon stays legible on the chosen color.

## Non-goals

- Multiple custom slots, gradients, opacity, or per-track accents.
- A native OS color dialog (rejected: inconsistent with the app).
- New dependencies or a build step.

## Approach

A small canvas wheel drawn in vanilla JS. Hue is the angle, saturation is
the distance from the center, and a separate slider controls HSV value.
This matches the app's look, works offline, and needs no library. The
native `<input type="color">` was cheaper but opens a foreign dialog and is
not a circle; a fixed palette was simpler but does not meet the request.

## Behavior

- Settings → Акцент lists the three presets and «Свой цвет».
- Clicking a preset applies it and collapses the picker.
- Clicking «Свой цвет» expands the picker and selects the custom accent.
  The first time, it starts from the accent that was active before.
- Wheel pointer drag updates hue/saturation; brightness and HEX update the
  same color. A small handle marks the current point.
- Values are normalized to `#rrggbb`; 3-digit HEX is accepted.
- The custom swatch and preview show the chosen color.

## Data and theming

- Settings: `ui.accent` (`green` / `burgundy` / `turquoise` / `custom`)
  and `ui.accentCustom` (`#rrggbb`).
- Presets keep their CSS blocks under `html[data-accent="..."]`.
- For `custom`, JS sets inline `--accent`, `--accent-soft` (16%),
  `--accent-glow` (40%), and `--on-accent`. Presets remove those inline
  values so their CSS blocks win again.
- `--on-accent` is the higher-contrast of near-black `#041a20` and white,
  using WCAG relative luminance.
- A missing or invalid custom value falls back to `#0a9fc4`.

## Constraints

- Vanilla HTML/CSS/JS, no new dependencies.
- Russian UI copy, English code and comments.
- Respect `prefers-reduced-motion` (the global rule already disables
  animations).
- Keep the existing keyboard and preset behavior intact.

## Files

- `src/choreia/web/index.html`: custom button and picker markup.
- `src/choreia/web/js/app.js`: color math, apply/persist, picker events.
- `src/choreia/web/css/app.css`: picker layout, wheel, slider, swatch.
- `README.md`: mention the custom accent.

## Verification

- Presets still apply and highlight.
- Custom HSV/HEX values update `--accent` live and persist after reload.
- Check blue, black, and white bases, including play-icon contrast.
- `node --check src/choreia/web/js/app.js`, `pytest`, build, install, and
  compare the installed exe hash with the build.
