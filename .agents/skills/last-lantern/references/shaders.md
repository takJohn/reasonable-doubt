# Last Lantern Shader & Rendering Reference

Adapted from `src/render/renderer.ts` and `src/render/batch.ts` in [kevintngo/last-lantern](https://github.com/kevintngo/last-lantern) (MIT License).

## 1. 35mm Cel-Film Post-Process (`FILM_FRAG`)

Gives a painted Three.js scene the feel of 1990s hand-drawn animation photographed onto 35mm print stock: subtle optical softness, warm halation, gentle print shoulder, angled value-noise film grain (no grid scanlines), and a soft vignette.

```glsl
// Angled PCG value noise for organic film grain (avoids square-lattice scanlines)
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
float rnd(ivec2 p, uint f) {
  return float(pcg(uint(p.x) + pcg(uint(p.y) + pcg(f))) >> 8) * (1.0 / 16777216.0);
}
float vnoise(vec2 p, uint f) {
  ivec2 i = ivec2(floor(p));
  vec2 u = fract(p);
  u = u * u * (3.0 - 2.0 * u);
  return mix(
    mix(rnd(i, f), rnd(i + ivec2(1, 0), f), u.x),
    mix(rnd(i + ivec2(0, 1), f), rnd(i + ivec2(1, 1), f), u.x),
    u.y
  );
}

vec3 applyFilmLook(vec3 c, vec2 uv, vec2 fragCoord, float frame, float filmAmount) {
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  // Gentle print shoulder & slightly lifted blacks
  c = c * (1.0 + 0.06 * filmAmount) / (1.0 + 0.06 * filmAmount * c);
  c = c * (1.0 - 0.022 * filmAmount) + vec3(0.021, 0.02, 0.02) * filmAmount;
  // Two-scale angled grain, strongest in mid-tones
  uint fi = uint(frame);
  float g = vnoise(mat2(0.891, 0.454, -0.454, 0.891) * fragCoord / 1.9, fi)
          + vnoise(mat2(0.530, -0.848, 0.848, 0.530) * fragCoord / 1.25, fi + 977u) - 1.0;
  c += g * 0.035 * filmAmount * (0.35 + 0.65 * (1.0 - abs(l * 2.0 - 1.0)));
  // Soft projector-lens vignette
  vec2 q = uv - 0.5;
  c *= 1.0 - dot(q, q) * 0.42 * filmAmount;
  return c;
}
```

> **Note for WebGL1 / `onBeforeCompile` in Reasonable Doubt**: `MeshBasicMaterial` in Three.js uses GLSL 300 es on WebGL2 (which supports `uint` and `ivec2`). If supporting WebGL1 fallback or keeping `onBeforeCompile` minimal, replace the `uint` PCG hash with a float-only rotated value noise or disable grain when `prefers-reduced-motion: reduce` is active.

## 2. Painting Colour Grading (`paint`)

Separately tint shadows (`uBgLo`), highlights (`uBgHi`), white balance (`uBgWb`), and saturation (`uBgSat`) to unify a painted background with the room's mood:

```glsl
vec3 paintGrade(vec3 c, vec3 wb, vec3 lo, vec3 hi, float sat) {
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  c *= wb * mix(vec3(1.0), hi, smoothstep(0.3, 0.9, l))
          * mix(lo, vec3(1.0), smoothstep(0.05, 0.4, l));
  float l2 = dot(c, vec3(0.3, 0.55, 0.15));
  return max(mix(vec3(l2), c, sat), 0.0);
}
```

## 3. Warm Practical Light Pools

For flickering lamps, candles, or overhead jury-room fixtures, compute a soft quadratic falloff in screen/image space and add it weighted by luminance so shadows warm up naturally without washing out dark ink lines:

```glsl
vec3 addWarmPool(vec3 col, vec2 p, vec2 lightPos, float radius, vec3 lightCol, float intensity) {
  vec2 d = (p - lightPos) * vec2(1.0, 1.35);
  float q = dot(d, d) / (radius * radius);
  float f = max(0.0, 1.0 - q);
  float lum = dot(col, vec3(0.3, 0.55, 0.15));
  return col + (col * 0.55 + lum * 0.6) * lightCol * (f * f * intensity);
}
```

## 4. Cel Sprite Readability (If Layering Cutout Sprites)

When compositing separate character or prop textures over a painted room:

- **Dark-paint lift**: Unpremultiply, blend toward `sqrt(u)`, boost saturation slightly, and re-premultiply so dark silhouettes still read against night/dim rooms.
- **Screen-space rim light**: Sample alpha offset along `dFdx(vUv)` / `dFdy(vUv)` toward the light direction; where the offset is transparent (`1.0 - neighborAlpha`), add a thin cool or warm rim highlight.
- **Zoom-invariant re-inking**: Sample `min` alpha across `±dFdx * inkW` and `±dFdy * inkW`; mix `t.a - inner` toward dark plum ink (`vec3(0.1, 0.06, 0.12)`) so outlines stay crisp at any viewport size.

## 5. Integrating into Reasonable Doubt (`room.js` / `stage2/room.js`)

Reasonable Doubt renders a single 1536×1024 illustrated painting on an orthographic `PlaneGeometry(1, 1)` using `MeshBasicMaterial` + `onBeforeCompile` (`animateFace(vMapUv)`).

To apply Last Lantern's atmosphere cleanly in `room.js`:
1. Keep `toneMapped: false` and `texture.colorSpace = T.SRGBColorSpace`.
2. Inject light pooling or subtle film-look grading right after `#include <map_fragment>` in `material.onBeforeCompile`.
3. Freeze `juryTime` and swap to the `still` material whenever `prefers-reduced-motion: reduce` matches or `document.hidden` is true.
