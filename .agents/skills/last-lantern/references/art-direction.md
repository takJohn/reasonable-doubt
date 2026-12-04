# Last Lantern Art Direction & Asset Prompting Reference

Adapted from `PROMPT.md` and `tools/make_art_spec.py` in [kevintngo/last-lantern](https://github.com/kevintngo/last-lantern) (MIT License).

## Visual Identity (1990s Hand-Drawn Animated Feature)

- **Medium**: Traditional 1990s hand-drawn animated feature film — painted gouache/watercolour backgrounds combined with hand-inked animation cels. Never digital-airbrushed, glossy plastic, sterile modern vector, or stained-glass.
- **Linework**: Clean, tapered dark-plum or warm sepia ink outlines (not pure digital `#000000`).
- **Colour & Value**:
  - Flat opaque gouache colours with one or two crisp shadow tones on characters/props.
  - Warm amber/tungsten/firelight key light paired with cool desaturated blue-grey or violet shadow sides.
  - Dark rooms stay readable: unlit areas fall into cool shadow with soft ambient bounce rather than crushed black.
- **Atmosphere**: Subtle film grain, warm halation around lamps/fixtures, gentle depth falloff / vignette framing the focal figures.

## Prompting Rules for Consistent Assets

1. **Anchor on a Reference Sheet**: When editing or generating follow-up views (e.g., a returning juror like Ruth across stages, or new room variants), pass the existing room or character sheet as an image reference and explicitly lock proportions, costume, palette, and line weight.
2. **State Framing & Camera Explicitly**: Specify exact camera angle, horizon/eye level, and figure spacing (for Reasonable Doubt, four seated jurors evenly distributed along the table so portrait hit-targets at ~12%, 36%, 61%, 86% align cleanly with faces on a `1536×1024` 3:2 canvas).
3. **Avoid Unwanted Artifacts**: Explicitly forbid UI chrome, text, labels, watermarks, or extra figures. For isolated UI/prop assets (e.g., parchment panels, brass buttons, evidence stamps), request a transparent background with clean margins and no cast ground shadow.

## Reusable Style Block (for Image Generation Prompts)

Use or adapt this style clause when generating new stage rooms or illustrated props for Reasonable Doubt:

> Illustrated in the style of a classic 1990s traditional hand-drawn animated feature film: hand-painted gouache background with rich brushwork, characters drawn like hand-inked animation cels with clean tapered dark-plum ink outlines and one or two crisp shadow tones. Warm amber practical lighting from overhead/table lamps contrasted against cool desaturated blue-grey and violet shadows. No glossy 3D rendering, no modern vector/SVG flatness, no text or labels.

## UI Material Vocabulary (Optional Inspiration)

Last Lantern's illustrated UI pairs tactile physical materials with plain DOM controls:
- **Dark walnut wood** with fine painted grain and **polished brass borders/rivets** for buttons and plaques.
- **Warm aged cream parchment** with slightly uneven deckled edges and faint paper fibres for dialog panels and exhibits.
- **Expressive serif typography** paired with crisp, legible body text on desktop and mobile.
