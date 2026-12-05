# Phase 1 — Architecture & Build Plan

## 1. Project Location, Content Scope & Setup
- **Directory:** `c:\Users\user\Documents\Asad\fluxconvert\` (dedicated sibling Next.js repository outside the unrelated Android `app` repo).
- **Stack:** Next.js (App Router), React, TypeScript (`strict: true`), Tailwind CSS, Framer Motion, Lucide React.
- **Extra Dependencies:** **None needed.** The Framer `LiquidGradient` shader is a single WebGL2 fragment shader (~260 lines of GLSL) that runs natively via a lightweight `<canvas>` WebGL2 wrapper with zero third-party 3D bundle overhead (~3 KB vs ~150+ KB for Three.js). All decisions will be recorded in `docs/DECISIONS.md`.
- **Content & Purpose Update (MediaConverter Applications Hub):**
  - Preserve 100% of the Framer visual design, layout, typography, colors, WebGL2 `LiquidGradient` shaders, 3D `DeviceMockup` perspectives, and Framer Motion springs/animations.
  - Replace all leftover Swift fitness/nutrition/calorie template copy & food screenshots with **FluxConvert / MediaConverter** copy and real screenshots from the user's `app` (Android) and `mediaconverter-desktop` (Windows/Linux/macOS) repositories:
    - **Features & Large Feature:** Highlight `1,500+` sites (`yt-dlp` + `NewPipeExtractor`), `100%` offline `FFmpeg` converter (`MP3`, `M4A`, `OPUS`, `FLAC`, `WAV`, `MP4`), gallery saver (`gallery-dl`), and cross-platform Android + Desktop support, using real dark-mode app screenshots (`08.jpg`, `06.jpg`, `05.jpg`, `07.jpg`, `03.jpg`) inside the 3D iPhone frames.
    - **Pricing / Applications (`#pricing`):** Present the two free open-source editions side by side in the exact 2-card layout (`Android App` `$0 /free` + `Desktop App` `$0 /free`) with direct download links to `/download` and GitHub Releases (`muhammedasadn/mediaconverter` and `muhammedasadn/mediaconverter-desktop`).
    - **Testimonials, FAQ, Bottom CTA, Footer & Sub-Routes (`/download`, `/blog`, `/contact`, `/legal/*`):** Updated consistently for MediaConverter users, with `/download` providing OS/architecture-specific installers (`arm64-v8a`, `x86_64`, `universal` APKs; Windows `.exe`/`.msi`, Linux `.AppImage`/`.deb`, macOS `.dmg`).

---

## 2. Folder Structure

```text
fluxconvert/
├── docs/
│   ├── INSPECTION.md
│   ├── PLAN.md
│   ├── DECISIONS.md
│   ├── PROGRESS.md
│   └── QA_REPORT.md
├── reference/
│   ├── desktop/
│   ├── tablet/
│   └── mobile/
├── public/
│   ├── assets/
│   │   ├── frames/          # group-5, group-6, group-9 iPhone 17 Pro bezels
│   │   ├── screens/         # 5 app UI screens
│   │   ├── avatars/         # 9 testimonial portraits
│   │   ├── shaders/         # static poster fallbacks
│   │   ├── brand/           # logo.png, favicon.png, og-image.png
│   │   └── fonts/           # Inter Display & Inter .woff2 (if needed locally)
│   └── favicon.ico
└── src/
    ├── app/
    │   ├── layout.tsx       # Root metadata, fonts, dark #000 base, Navbar & Footer
    │   ├── globals.css      # CSS variables, design tokens, typography presets, OpenType cv features
    │   ├── page.tsx         # Home landing page (all 9 sections)
    │   ├── sitemap.ts       # XML sitemap
    │   ├── blog/page.tsx
    │   ├── download/page.tsx
    │   ├── contact/page.tsx # Contact form with client validation & submit state + FAQ
    │   └── legal/
    │       ├── terms/page.tsx
    │       └── privacy/page.tsx
    ├── components/
    │   ├── ui/
    │   │   ├── Button.tsx       # Dark (#1c1c1c) & White (#fff) pill variants
    │   │   ├── Badge.tsx        # Pill feature badges (#141414, radius 63px)
    │   │   ├── Card.tsx         # Surface #141414 + 2px rgba(255,255,255,0.08) ring
    │   │   ├── Eyebrow.tsx      # #4bd927 16px section label
    │   │   └── Icons.tsx        # Exact reference SVG icon set
    │   ├── layout/
    │   │   ├── Container.tsx    # 1100px / 800px max-width wrappers
    │   │   ├── Section.tsx      # Responsive section padding tokens
    │   │   ├── Navbar.tsx       # Desktop/Tablet bar + Mobile animated drawer
    │   │   └── Footer.tsx       # Brand, 3 link columns, socials, fit-text Fluxconvert wordmark
    │   ├── three/
    │   │   ├── LiquidGradient.tsx  # Lazy-loaded WebGL2 shader (IntersectionObserver pause, DPR cap, reduced-motion & poster fallback)
    │   │   └── DeviceMockup.tsx    # Exact matrix3d 3D iPhone 17 Pro mockup (vertical/horizontal/responsive size)
    │   └── sections/
    │       ├── HeroSection.tsx
    │       ├── BenefitsSection.tsx
    │       ├── FeaturesSection.tsx
    │       ├── LargeFeatureSection.tsx
    │       ├── TestimonialsSection.tsx
    │       ├── PricingSection.tsx
    │       ├── FaqSection.tsx
    │       └── BottomCtaSection.tsx
    ├── data/
    │   └── siteContent.ts   # Typed data for benefits, features, testimonials, pricing, FAQs, subpages
    ├── hooks/
    │   ├── useMediaQuery.ts
    │   ├── useReducedMotion.ts
    │   └── useInViewPause.ts
    └── lib/
        ├── motion.ts        # Exact Framer springs (300/50, 500/80, duration:2/bounce:0, 0.4/0.2) & variants
        └── utils.ts
```

---

## 3. Component Tree (Home Page)

```text
RootLayout
├── Navbar (sticky, backdrop-blur(5px), Mobile Open/Closed animated drawer)
├── <main>
│   ├── HeroSection
│   │   ├── LiquidGradient (Hero silver/obsidian shader, dynamic import ssr:false)
│   │   ├── RatingTag ("4.9 ★ across 200+ reviews", spring delay 0.1)
│   │   ├── HeroHeading + Subtitle (spring delay 0.2)
│   │   ├── Button ("Download for free", dark, spring delay 0.3)
│   │   └── DeviceMockup (right-blue, spring delay 0.4 + scroll y: 64->0)
│   ├── BenefitsSection (#benefits)
│   │   └── 2+1 Bento Grid (No sign-up, No ads, Just fast conversion + left-blue DeviceMockup)
│   ├── FeaturesSection (#features)
│   │   ├── FeatureRow 1 (Phone Card w/ Amber LiquidGradient + right-blue DeviceMockup | "Video" / Calories)
│   │   ├── FeatureRow 2 ("Consistency" / Friends | Phone Card w/ Amber LiquidGradient + left-blue DeviceMockup)
│   │   └── FeatureRow 3 (Phone Card w/ Amber LiquidGradient + right-blue DeviceMockup | "Community" / Challenges)
│   ├── LargeFeatureSection (#main-feature)
│   │   ├── Eyebrow + H2 + Lead
│   │   ├── DeviceMockup (horizontal right-blue on Desktop/Tablet, upright straight-blue on Mobile)
│   │   └── 3 Feature Pill Badges
│   ├── TestimonialsSection (#testimonials)
│   │   ├── Eyebrow + H2 + Lead
│   │   └── Testimonial Grid (9 cards on Desktop 3-col / Tablet 2-col; 3 cards on Mobile 1-col)
│   ├── PricingSection (#pricing)
│   │   ├── Eyebrow + H2 + Lead
│   │   ├── PricingCard ("Starter" $0/month)
│   │   ├── PricingCard ("Pro" $12/month)
│   │   └── Fineprint ("Cancel anytime. Prices in USD, billed per account.")
│   ├── FaqSection (#faq)
│   │   ├── ShaderLogoCard (Amber LiquidGradient + centered 86×86 logo mark)
│   │   └── Eyebrow + H2 + 4 FAQ Q&A blocks
│   └── BottomCtaSection
│       └── Rounded 32px Card (Eyebrow + H2 + Lead + White Button + micro caption + DeviceMockup w/ bottom fade)
└── Footer
    ├── Brand + Tagline + 3 Columns (Product, Company, Legal)
    ├── Divider + Copyright + 3 Social Links
    └── Cropped Giant "Fluxconvert" Wordmark
```

---

## 4. Approach for 3D & Shader Elements
1. **`LiquidGradient` (5 instances):**
   - Built as a custom React `<canvas>` WebGL2 component (`dynamic(() => import(...), { ssr: false })`) porting the exact extracted GLSL fragment shader (`LiquidGradient.C4hynX6j.mjs`).
   - Uses `IntersectionObserver` to pause `requestAnimationFrame` when off-screen, caps `devicePixelRatio` at `Math.min(window.devicePixelRatio, 2)` (with `0.5` buffer scale), shows the exact reference static `fallbackImage` `<Image>` underneath while initializing or when `prefers-reduced-motion: reduce` is active / WebGL2 is unavailable.
2. **`DeviceMockup` (7 instances):**
   - Reproduces the exact `402×874` geometry, `matrix3d(...)` 3D perspective transforms, `-90deg` horizontal rotation, and layered Deep Blue iPhone 17 Pro hardware bezel PNGs (`group-5`, `group-6`, `group-9`).
   - Scroll-linked entrance (`y: 64 -> 0` or `±32 -> 0` using `stiffness: 500, damping: 80` spring) matching Framer's `__framer__transformTargets`.

---

## 5. Brick-by-Brick Build Order (Phase 2 -> Phase 3 -> Phase 4)
1. **Phase 2 Setup:** Scaffold Next.js App Router + Tailwind + TypeScript in `fluxconvert/`, download all assets to `public/assets/`, configure `globals.css`, `tailwind.config`, `next/font` (`Inter` / `Inter Display`), `src/lib/motion.ts`, `docs/DECISIONS.md`, and `docs/PROGRESS.md`.
2. **Global Layout & Primitives:** `Container`, `Section`, `Card`, `Button`, `Badge`, `Eyebrow`, `Icons`.
3. **Navbar** (Desktop, Tablet, Mobile Closed + Mobile Open drawer) -> verify & match screenshots.
4. **Hero Section** (Static -> Entrance stagger animations -> WebGL2 `LiquidGradient` + 3D `DeviceMockup`) -> verify at `1440 / 820 / 390`.
5. **Benefits Section** -> verify & match at all 3 widths.
6. **Features Section** (3 rows + 3 Amber Shaders + 3 3D mockups) -> verify & match at all 3 widths.
7. **Large Feature Section** (Horizontal Desktop/Tablet <-> Vertical Mobile orientation flip + 3 pills) -> verify & match.
8. **Testimonials Section** (9 cards 3-col -> 2-col -> 3 cards 1-col) -> verify & match.
9. **Pricing Section** (Starter & Pro nested `#141414` / `#1c1c1c` cards + 10 icons) -> verify & match.
10. **FAQ Section** (Amber Shader Logo Card + 4 Q&As) -> verify & match.
11. **Bottom CTA Section** -> verify & match.
12. **Footer** (Columns, socials, cropped `Fluxconvert` wordmark) -> verify & match.
13. **Sub-Routes & Functionality** (`/blog`, `/download`, `/contact` form, `/legal/terms`, `/legal/privacy`, metadata, OG, favicon, sitemap).
14. **Phase 4 QA & Polish:** `npm run build`, production server comparison at `1440 / 1024 / 820 / 390`, Lighthouse 90+ audit, and `docs/QA_REPORT.md`.
