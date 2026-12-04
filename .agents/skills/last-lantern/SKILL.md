---
name: last-lantern
description: >-
  Apply the hand-drawn 1990s animated feature art direction, Three.js shader
  techniques, and asset-pipeline patterns from Kevin Ngo's Last Lantern
  (https://github.com/kevintngo/last-lantern) to Reasonable Doubt. Use when
  designing or updating illustrated scenes (such as room.js or new stages),
  adding Three.js lighting/post-processing shaders (film grain, halation,
  vignette, cel rim/ink lines), or authoring prompts and specs for new
  hand-painted room art and UI assets.
---

# Last Lantern Art & Rendering Skill

This skill distills the visual direction, Three.js shader pipeline, and asset-generation practices from [kevintngo/last-lantern](https://github.com/kevintngo/last-lantern) for use in **Reasonable Doubt**.

## When to Use

- Adding or polishing an illustrated scene in `room.js`, `stage2/room.js`, or a new case stage.
- Adding 35mm cel-film post-processing (grain, halation, print shoulder, vignette) or dynamic warm/cool lighting in Three.js.
- Generating or editing new room paintings, juror portraits, or illustrated UI elements so they match the warm, hand-painted 1990s animated feature look.

## Core Principles

1. **Painted Background + Hand-Inked Cel Contrast**
   - Treat the room/environment as a warm, hand-painted gouache background and foreground characters/elements as crisp hand-inked animation cels.
   - Avoid glossy plastic materials, harsh digital gradients, vector/SVG flatness, or overly saturated neon colours.
   - Anchor the palette in **warm amber/lamplight highlights** against **cool desaturated blue-grey or plum shadows** so dark areas still read clearly.
   - See [art-direction.md](./references/art-direction.md) for full art-direction rules and image-prompting templates.

2. **Three.js Illustrated Shader Pipeline**
   - **Soft painting edges & grading**: Grade the painting with subtle white-balance, shadow/highlight tint, and saturation controls, softening the outer border so edges never streak.
   - **Low-res warm light pools**: Accumulate soft point lights (lamps, braziers, practicals) in a lightweight pass or uniform array and add them onto the painted scene, attenuated by shadow masks.
   - **35mm film post-process**: Finish frames with light optical softness (preserving ink lines), warm halation on bright highlights, a gentle tonal shoulder with slightly lifted blacks, angled two-scale PCG value-noise film grain (strongest in mid-tones, avoiding grid scanlines), and a soft lens vignette.
   - **Cel sprite readability (when layering sprites/cutouts)**: Use screen-space derivatives (`dFdx`/`dFdy`) for zoom-invariant re-inking and thin rim lighting, plus dark-paint lift so figures remain readable against dark backgrounds.
   - See [shaders.md](./references/shaders.md) for GLSL reference snippets and Reasonable Doubt integration notes.

3. **Respect Reasonable Doubt's Constraints**
   - **Zero-dependency browser delivery**: Reasonable Doubt loads Three.js from `./vendor/three.module.js` with no bundler; keep shaders self-contained inside ES modules (`room.js`, `stage2/room.js`).
   - **Graceful fallback & accessibility**: Keep the static background image and clickable portrait buttons working if WebGL fails, and honour `prefers-reduced-motion: reduce` and `document.hidden` (pausing animation loops and falling back to a still frame).
   - **Performance**: Cap `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))` and throttle/pause rendering when hidden.

## Workflow for Adding or Updating a Scene

1. **Art & Concept**: Draft the scene composition and lighting plan using [art-direction.md](./references/art-direction.md) (warm practical key light, cool ambient shadow, clear character silhouettes aligned to clickable portrait anchors).
2. **Texture & Layout**: Wire the painting into Three.js with `SRGBColorSpace`, orthographic framing, and `ResizeObserver` layout matching `stage2/room.js`.
3. **Motion & Atmosphere**: Add subtle shader motion (breathing/sway) and optionally layer Last Lantern's grading, warm light pool, or 35mm film pass from [shaders.md](./references/shaders.md).
4. **Verify**:
   - Confirm zero console/shader compilation errors in desktop and mobile viewports.
   - Toggle `prefers-reduced-motion: reduce` and confirm the scene renders cleanly as a still frame.
   - Confirm portrait hit-targets remain aligned with faces across window resizes.

## Attribution

Techniques and reference shaders are adapted from Kevin Ngo's [Last Lantern](https://github.com/kevintngo/last-lantern) (MIT License).
