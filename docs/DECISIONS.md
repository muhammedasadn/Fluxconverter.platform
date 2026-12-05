# Architecture & Engineering Decisions

## 1. Separate Project Directory (`fluxconvert/`)
- Created `c:\Users\user\Documents\Asad\fluxconvert` as a clean sibling Next.js repository rather than nesting inside the unrelated Android Gradle repository (`app/`).

## 2. WebGL2 Shader Implementation (`LiquidGradient`)
- **Decision:** Implement the 5 Framer `LiquidGradient` canvases using a native WebGL2 React component (`src/components/three/LiquidGradient.tsx`) running the exact GLSL fragment shader extracted from the reference (`LiquidGradient.C4hynX6j.mjs`), rather than installing Three.js / R3F or Spline.
- **Justification:** The reference uses a procedural 2D WebGL2 fragment shader (no 3D meshes or `.splinecode` scenes). A direct WebGL2 wrapper reproduces the exact OKLab/LCH turbulence output with ~3 KB of code instead of adding ~150+ KB of Three.js runtime, keeps Lighthouse Performance high, caps `devicePixelRatio` at `2`, pauses `requestAnimationFrame` via `IntersectionObserver` when off-screen, and falls back to the static reference poster image under `prefers-reduced-motion: reduce`.

## 3. 3D Perspective iPhone Mockups (`DeviceMockup`)
- **Decision:** Implement `src/components/three/DeviceMockup.tsx` using the exact `402×874` geometry, CSS `matrix3d(...)` perspective transforms, and transparent Deep Blue iPhone 17 Pro hardware frame PNGs (`right`, `left`, `straight`) from `Device_Mockups_3`.
- **Justification:** Matches the exact reference perspective, rotation (`-90deg` horizontal desktop/tablet -> upright vertical mobile), and hardware bezels with crisp GPU-composited transforms.

## 4. Font Loading (`Inter Display` + `Inter`)
- **Decision:** Self-host the exact `"Inter Display"` `.woff2` weights (`500`, `600`, `700`, `900`) from the reference via `next/font/local` paired with `next/font/google` `Inter` fallback and OpenType stylistic alternates (`'cv12', 'cv05', 'cv13', 'cv06'`).
- **Justification:** Guarantees zero external font network latency and pixel-exact heading metrics (`-0.03em` tracking at `94px`/`64px`/`56px`/`48px`).

## 5. Content Scope (MediaConverter Applications Hub)
- **Decision:** Preserve 100% of the Framer visual design, tokens, layout, shaders, and animations while replacing the leftover Swift fitness/nutrition template copy and mockups with **FluxConvert / MediaConverter** (Android & Desktop applications from `muhammedasadn/mediaconverter` and `muhammedasadn/mediaconverter-desktop`), real dark-mode app screenshots, and working `/download` release links.
- **Extra Dependencies Added:** `framer-motion` (animations, springs, scroll/in-view transitions), `lucide-react` (supplementary UI icons alongside exact reference inline SVGs). Zero extra unrequested packages.
