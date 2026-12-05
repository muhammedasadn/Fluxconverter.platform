# Phase 1 — Site Inspection Report

**Reference URL (Source of Truth):** `https://incomparable-concept-941510-c41ab345b.framer.app/`  
**Inspected Viewports:** Desktop (`1440×900`), Tablet (`820×1080`), Mobile (`390×844`)  
**Page Metadata:**
- `<title>`: `Swift - Mobile App Website Template`
- `meta[name="description"]`: `Swift is a premium Framer template for mobile app landing pages, styled around a fitness app concept. Fully responsive, easy to customize, and ready to launch — perfect for showcasing any app.`
- Favicon: `https://framerusercontent.com/images/xexRGRpmArjYYezTN1bRu1XZSU.png`
- OG / Twitter Image: `https://framerusercontent.com/images/38qbt2jnVXY8YMYxrmILyX1gByk.png` (`summary_large_image`)
- Root / Body Background: `#000000` (`rgb(0, 0, 0)`)
- Document Dimensions: Desktop `1425 × 9082 px` | Tablet `805 × 11229 px` | Mobile `375 × 11938 px` (expanded)

> **Important Content Note:** The reference page is a partially customized Framer template. Navbar/Footer branding (`FluxConvert` / `Fluxconvert`), Hero copy (`Convert Any File in Seconds`), and Benefits cards (`No sign-up`, `No ads`, `Just fast conversion`) use **FluxConvert** copy, while Features, Large Feature, Testimonials, Pricing, FAQ, CTA Section Alt, Footer tagline/copyright (`© 2026 Swift. All rights reserved.`), phone screen UI overlays, and sub-routes retain the underlying **Swift** template copy.

---

## 1. Full Section List (Top to Bottom)

| # | Section | ID | Desktop (`1440px`) `y`, `h` | Tablet (`820px`) `y`, `h` | Mobile (`390px`) `y`, `h` | Reference Screenshots (`reference/`) |
|---|---|---|---|---|---|---|
| 0 | **Navbar** (`Desktop` / `Mobile Closed` / `Mobile Open`) | — | Sticky/fixed top, `h: 66px` | Sticky/fixed top, `h: 66px` | Fixed top, `h: 65px` (dropdown on click) | `desktop/step_8_shot_1.png`, `desktop/step_49_shot_1_hover_nav.png`, `tablet/step_97_shot_1_tablet_full_01.png`, `mobile/step_114_shot_1_mobile_01_top.png`, `mobile/step_249_shot_1_mobile_menu_open_verified.png` |
| 1 | **Hero Section** | — | `y: 0`, `h: 1021px` | `y: 0`, `h: 985px` | `y: 0`, `h: 773px` | `desktop/step_8_shot_1.png`, `desktop/step_8_shot_2.png`, `tablet/step_97_shot_1_tablet_full_01.png`, `mobile/step_114_shot_1_mobile_01_top.png`, `mobile/step_116_shot_2_mobile_03_scroll.png` |
| 2 | **Benefits Section** (2+1 Bento Grid) | `#benefits` | `y: 1021`, `h: 846px` | `y: 985`, `h: 889px` | `y: 773`, `h: 1486px` | `desktop/step_8_shot_2.png`, `desktop/step_8_shot_3.png`, `tablet/step_97_shot_2_tablet_full_02.png`, `mobile/step_116_shot_3_mobile_04_scroll.png`, `mobile/step_116_shot_4_mobile_05_scroll.png` |
| 3 | **Features Section** (3 alternating split rows) | `#features` | `y: 1867`, `h: 1720px` | `y: 1874`, `h: 2921px` | `y: 2259`, `h: 1936px` | `desktop/step_8_shot_3.png`, `desktop/step_8_shot_4.png`, `desktop/step_8_shot_5.png`, `tablet/step_97_shot_3_tablet_full_03.png`–`05.png`, `mobile/step_116_shot_4_mobile_05_scroll.png`–`07.png` |
| 4 | **Large Feature Section** | `#main-feature` | `y: 3587`, `h: 827px` | `y: 4795`, `h: 809px` | `y: 4194`, `h: 943px` | `desktop/step_8_shot_5.png`, `desktop/step_8_shot_6.png`, `tablet/step_97_shot_6_tablet_full_06.png`, `mobile/step_116_shot_7_mobile_08_scroll.png` |
| 5 | **Testimonial Section** (3×3 Desktop, 2-col Tablet, 3 cards Mobile) | `#testimonials` | `y: 4414`, `h: 1168px` | `y: 5604`, `h: 1372px` | `y: 5137`, `h: 2445px` | `desktop/step_8_shot_6.png`, `desktop/step_8_shot_7.png`, `tablet/step_97_shot_7_tablet_full_07.png`–`08.png`, `mobile/step_116_shot_8_mobile_09_scroll.png`–`10.png` |
| 6 | **Pricing Section** (Starter & Pro) | `#pricing` | `y: 5582`, `h: 992px` | `y: 6976`, `h: 983px` | `y: 7583`, `h: 1641px` | `desktop/step_8_shot_8.png`, `desktop/step_23_shot_2.png`, `tablet/step_97_shot_9_tablet_full_09.png`, `mobile/step_116_shot_10_mobile_11_scroll.png`–`12.png` |
| 7 | **FAQ Section** (Shader logo card + 4 Q&As) | `#faq` | `y: 6574`, `h: 822px` | `y: 7958`, `h: 1296px` | `y: 9224`, `h: 1253px` | `desktop/step_8_shot_9.png`, `tablet/step_97_shot_10_tablet_full_10.png`, `mobile/step_116_shot_12_mobile_13_scroll.png`–`14.png` |
| 8 | **CTA Section Alt** | — | `y: 7395`, `h: 1019px` | `y: 9254`, `h: 1049px` | `y: 10477`, `h: 798px` | `desktop/step_8_shot_10.png`, `desktop/step_8_shot_11.png`, `tablet/step_97_shot_11_tablet_full_11.png`, `mobile/step_116_shot_14_mobile_15_scroll.png` |
| 9 | **Footer CTA** | — | `y: 8414`, `h: 668px` | `y: 10303`, `h: 561px` | `y: 11274`, `h: 664px` | `desktop/step_8_shot_11.png`, `tablet/step_97_shot_12_tablet_full_12.png`–`13.png`, `mobile/step_116_shot_15_mobile_16_scroll.png` |

---

## 2. Design Tokens (Measured from Live DOM & Stylesheets)

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#000000` (`rgb(0, 0, 0)`) | Root/body background, white-button text |
| `--bg-surface-deep` | `#0c0c0c` (`rgb(12, 12, 12)`) | Hero shader dark tone |
| `--bg-surface-card` | `#141414` (`rgb(20, 20, 20)`) | Benefit cards, Feature phone cards, Testimonial cards, Pricing outer card, Pill badges, FAQ shader card, CTA Alt card, Navbar bottom border |
| `--bg-surface-elevated` | `#1c1c1c` (`rgb(28, 28, 28)`) | Dark CTA button fill (`Download for free`), Pricing inner top container |
| `--bg-navbar` | `rgba(5, 5, 5, 0.12)` | Navbar translucent fill with `backdrop-filter: blur(5px)` |
| `--text-primary` | `#ffffff` (`rgb(255, 255, 255)`) | Headings, card titles, primary labels, white button fill |
| `--text-muted` | `rgba(255, 255, 255, 0.6)` (`#fff9`) | Subheadings, body copy, nav/footer links (default), captions |
| `--text-wordmark` | `rgba(255, 255, 255, 0.16)` | Giant footer `Fluxconvert` wordmark |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` (`#ffffff14`) | Card hairline ring (`box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.08)`) |
| `--accent-green` | `#4bd927` (`rgb(75, 217, 39)`) | Eyebrow labels, Hero rating star, Testimonial 5-star icons, Benefit/Pill/Pricing icons |
| `--accent-orange` | `#ff791b` (`rgb(255, 121, 27)`) | Warm UI accent inside app mockups |
| `--shader-amber-stop-1` | `rgb(12, 8, 5)` | Feature/FAQ LiquidGradient stop 1 |
| `--shader-amber-stop-2` | `rgb(36, 18, 8)` | Feature/FAQ LiquidGradient stop 2 |
| `--shader-amber-stop-3` | `rgb(107, 47, 16)` | Feature/FAQ LiquidGradient stop 3 |
| `--shader-amber-stop-4` | `rgb(240, 169, 107)` | Feature/FAQ LiquidGradient stop 4 |
| `--shader-amber-stop-5` | `rgb(20, 10, 6)` | Feature/FAQ LiquidGradient stop 5 |
| `--shader-hero-stops` | `rgb(71, 71, 71)`, `rgb(12, 12, 12)`, `rgb(61, 61, 61)`, `rgb(0, 0, 0)`, `rgb(0, 0, 0)` | Hero LiquidGradient palette |

### Gradients & Masks
- **Hero Section Bottom Fade Mask:** `mask-image: linear-gradient(#000 60%, #0000 100%)` (Mobile: `75%`).
- **Feature Card 1 & 3 Bottom Overlay (`207px` high):** `linear-gradient(180deg, rgba(20, 20, 20, 0) 52.973%, #141414 100%)` (`border-radius: 12px`).
- **Feature Card 2 Top Overlay (`207px` high):** `linear-gradient(180deg, #141414 0%, rgba(20, 20, 20, 0) 53.6402%)`.
- **Feature & FAQ Shader Radial Mask:** `mask-image: radial-gradient(50% 50%, rgba(0, 0, 0, 0) 0%, #000 216%)`.
- **CTA Alt Bottom Phone Fade (`height: 30%`):** `linear-gradient(180deg, rgba(20, 20, 20, 0) 52.973%, #141414 100%)`.

### Typography & Font Sources
- **Font Families:** `"Inter Display"` (weights `500`, `600`, `700`, `900`, normal/italic, `font-display: swap`) & `"Inter"` (`400`, `700`, `900`), served as `.woff2` subsets from `https://framerusercontent.com/assets/*.woff2`.
- **OpenType Features (Headings):** `font-feature-settings: 'cv12' on, 'cv05' on, 'cv13' on, 'cv06' on;`

| Role | Family | Weight | Desktop (`>=1200`) | Tablet (`810–1199`) | Mobile (`<=809`) | Line Height | Letter Spacing |
|---|---|---|---|---|---|---|---|
| Hero H1 | Inter Display | 700 | `94px` | `76px` | `48px` | `1.0` | `-0.03em` |
| CTA Alt H2 | Inter Display | 700 | `64px` | `64px` | `42px` | `1.0` | `-0.03em` |
| Section H2 | Inter Display | 700 | `56px` | `48px` | `38px` | `1.1` | `-0.03em` |
| Feature H2 / Price | Inter Display | 700 | `48px` | `48px` | `36px` | `1.1` | `-0.03em` |
| Benefit H3 / FAQ H3 | Inter Display | 600 | `36px` | `36px` | `36px` | `1.2` | `-0.03em` |
| Pricing Tier Title | Inter Display | 700 | `26px` | `26px` | `26px` | `1.2` | `-0.03em` |
| Testimonial Quote H4 | Inter Display | 600 | `20px` | `20px` | `20px` | `1.3` | `-0.02em` |
| Lead Subheading P | Inter Display | 500 | `20px` | `20px` | `20px` | `1.5` | `0em` |
| Card Subheading / FAQ Q | Inter Display | 500 | `18px` | `18px` | `18px` | `1.2` | `0em` |
| Standard Body / Eyebrow | Inter Display | 500 | `16px` | `16px` | `16px` | `1.5` | `0em` |
| Button Label | Inter Display | 500 | `16px` | `16px` | `16px` | `1.3` | `0em` |
| Small Body / Nav / Footer | Inter Display | 500 | `14px` | `14px` | `14px` | `1.5` | `0em` |
| Micro Caption | Inter Display | 500 | `12px` | `12px` | `12px` | `1.5` | `0em` |
| Footer Wordmark | Inter Display | 700 | `~208px` (fit-text) | scaled fit-text | scaled fit-text | `1.3` | `-0.03em` |

### Spacing, Radii, Shadows & Breakpoints
- **Breakpoints:** Desktop `>= 1200px` | Tablet `810px – 1199.98px` | Mobile `<= 809.98px`.
- **Container Max-Width:** `1100px` (Navbar, Benefits grid, Features, Testimonials, FAQ, CTA Alt, Footer); Pricing grid `max-width: 800px`.
- **Section Padding:**
  - Hero: `140px 64px 500px` (Desktop/Tablet), `124px 24px 300px` (Mobile)
  - Benefits: `24px 64px 80px` (Desktop), `24px 32px 80px` (Tablet), `24px 24px 64px` (Mobile)
  - Standard Sections: `80px 64px` (Desktop), `80px 32px` (Tablet), `64px 24px` (Mobile)
  - Footer: `80px 64px 24px` (Desktop), `64px 32px 24px` (Tablet), `56px 24px 24px` (Mobile)
- **Radii:** Cards `24px` (Pricing inner top `18px`, CTA Alt card `32px` desktop / `24px` mobile, Feature gradient overlay `12px`, Pills `63px`, Buttons `45px`).
- **Shadows:** Card ring `0 0 0 2px rgba(255, 255, 255, 0.08)` (`#ffffff14`).

---

## 3. Animation Inventory

| Element | Trigger | Type | Duration / Timing | Delay | Easing / Spring Config | Start State -> End State |
|---|---|---|---|---|---|---|
| Hero Rating Tag (`12qi26a`) | On load | Slide + Fade | Spring | `0.1s` | `stiffness: 300, damping: 50, mass: 1` | `opacity: 0.001, y: 30` -> `opacity: 1, y: 0` |
| Hero Title & Subtitle (`3qupdi`) | On load | Slide + Fade | Spring | `0.2s` | `stiffness: 300, damping: 50, mass: 1` | `opacity: 0.001, y: 48` -> `opacity: 1, y: 0` |
| Hero CTA Button (`oupfrg`) | On load | Slide + Fade | Spring | `0.3s` | `stiffness: 300, damping: 50, mass: 1` | `opacity: 0.001, y: 48` -> `opacity: 1, y: 0` |
| Hero Phone Mockup (`voan7t`) | On load | Slide + Fade | Spring | `0.4s` | `stiffness: 300, damping: 50, mass: 1` | `opacity: 0.001, y: 48` -> `opacity: 1, y: 0` |
| Hero Shader Backdrop (`1j51fsx`) | On load | Fade | `2.0s` | `0s` | `spring(duration: 2, bounce: 0)` | `opacity: 0.001` -> `opacity: 1` |
| Hero Phone & Bottom CTA Phone | On scroll / inView | Scroll-linked / inView transform | `0.3s` | `0s` | `spring(stiffness: 500, damping: 80, mass: 1)` | `y: 64` -> `y: 0` |
| Feature Phones 1 & 3, Large Feature Phone | On scroll / inView | Scroll-linked / inView transform | `0.3s` | `0s` | `spring(stiffness: 500, damping: 80, mass: 1)` | `y: 32` -> `y: 0` |
| Feature Phone 2 (top-down) | On scroll / inView | Scroll-linked / inView transform | `0.3s` | `0s` | `spring(stiffness: 500, damping: 80, mass: 1)` | `y: -32` -> `y: 0` |
| Benefits Cards, Feature Text, Section Headers, Testimonials, Pricing Cards, FAQ Items | `whileInView` (`once: true, amount: 0.5`) | Slide + Fade (staggered) | Spring | `0s` (`Q`), `0.1s` (`J`), `0.2s` (`Y`) | `stiffness: 300, damping: 50, mass: 1` | `opacity: 0, y: 48` -> `opacity: 1, y: 0` |
| Bottom CTA Card | `whileInView` (`once: true, amount: 0.3`) | Slide + Fade | `0.4s` | `0s` | `spring(duration: 0.4, bounce: 0.2)` | `opacity: 0, y: 48` -> `opacity: 1, y: 0` |
| LiquidGradient WebGL2 Shaders (5 instances) | Continuous | Procedural GLSL turbulence | Infinite loop | — | `u_speed: 0.32` (Hero), `0.2` (Cards) | Flowing OKLab/LCH liquid silk gradients |
| Nav & Footer Links | On hover | Color transition | `0.4s` | `0s` | `cubic-bezier(0.44, 0, 0.56, 1)` | `rgba(255,255,255,0.6)` -> `#ffffff` |
| Dark CTA Button (`Download for free`) | On hover / tap | Background subtle lighten | `0.2s` | `0s` | `ease: [0.27, 0, 0.51, 1]` | `#1c1c1c` -> `#262626` |
| Mobile Menu (`Mobile Closed` <-> `Mobile Open`) | On click (`=` / `×`) | Height/opacity + bar rotation | `0.2s–0.4s` | `0s` | `spring(stiffness: 400–500, damping: 30)` | Bars `y: ±4px` -> `rotate(±45deg)`, menu slide/fade |

---

## 4. 3D & Shader Inventory

There are **0** Spline embeds, **0** Three.js scenes, **0** Lottie files, and **0** `<video>` loops. All 3D/shader visuals are achieved via two lightweight Framer modules extracted verbatim:

1. **5 × WebGL2 GLSL Shaders (`LiquidGradient`):**
   - Source module: `https://framerusercontent.com/sites/K145osYxHiVCe7LzD3aay/LiquidGradient.C4hynX6j.mjs`
   - Renders a procedural multi-octave turbulence domain warp with OKLab/LCH palette interpolation, IGN/grain dithering, contrast/saturation adjustment, and soft gamut mapping.
   - **Instance 1 (Hero Backdrop):** `u_colors: [rgb(71,71,71), rgb(12,12,12), rgb(61,61,61), rgb(0,0,0), rgb(0,0,0)]`, `u_seed: 648`, `u_speed: 0.32`, `u_scale: 0.44`, `u_turbAmp: 0.6`, `u_turbFreq: 0.1`, `u_turbIter: 7`, `u_waveFreq: 3.8`, `u_ditherMode: 0`, `u_exposure: 1.1`, `u_contrast: 1.1`, `u_saturation: 1.0`.
   - **Instances 2–5 (Feature Cards 1–3 & FAQ Logo Card):** `u_colors: [rgb(12,8,5), rgb(36,18,8), rgb(107,47,16), rgb(240,169,107), rgb(20,10,6)]`, `u_seed: 674`, `u_speed: 0.2`, `u_scale: 0.62`, `u_turbAmp: 0.55`, `u_turbFreq: 0.12`, `u_turbIter: 8`, `u_waveFreq: 1.6`, `u_ditherMode: 2` (Grain), `u_dither: 0.04`, `u_exposure: 1.1`, `u_contrast: 1.2`, `u_saturation: 1.15`.
2. **7 × 3D Perspective iPhone 17 Pro Mockups (`Device_Mockups_3`):**
   - Source module: `https://framerusercontent.com/sites/K145osYxHiVCe7LzD3aay/Device_Mockups_3.D5UwN3cb.mjs`
   - Uses exact `402×874` base coordinates, scaled dynamically, applying a CSS `matrix3d(...)` 3D perspective warp + `borderRadius` to the app screen PNG, layered underneath a transparent Deep Blue iPhone 17 Pro hardware frame PNG (`group-5` right-angle, `group-6` left-angle, `group-9` straight).
   - **Orientations:** Hero (`right`), Benefits 3 (`left`), Feature 1 (`right`), Feature 2 (`left`), Feature 3 (`right`), Large Feature (`right` horizontal `-90deg` on Desktop/Tablet; `straight` vertical on Mobile), Bottom CTA (`right`).

---

## 5. Complete Asset List

### Hardware Frame PNGs (`mucahitgayiran/mockup-assets`)
- `https://raw.githubusercontent.com/mucahitgayiran/mockup-assets/main/group-5-69c0f3c3418ebe92ad116164-@2x.png` (iPhone 17 Pro Deep Blue — Right angle)
- `https://raw.githubusercontent.com/mucahitgayiran/mockup-assets/main/group-6-69c0f468418ebe92ad116183-@2x.png` (iPhone 17 Pro Deep Blue — Left angle)
- `https://raw.githubusercontent.com/mucahitgayiran/mockup-assets/main/group-9-69c0f56a418ebe92ad1161e0-@2x.png` (iPhone 17 Pro Deep Blue — Straight front)

### App Screen & Brand PNGs (`framerusercontent.com/images/`)
- Logo mark: `https://framerusercontent.com/images/Dq4R0iIaOqYgY3jj3I78iIPxiYQ.png?width=1024&height=1024`
- Favicon: `https://framerusercontent.com/images/xexRGRpmArjYYezTN1bRu1XZSU.png`
- OG Image: `https://framerusercontent.com/images/38qbt2jnVXY8YMYxrmILyX1gByk.png`
- Hero screen: `https://framerusercontent.com/images/osWNQiYtMG2yoLYLq2vmqdnzPU.png?width=780&height=1688`
- Benefits wide card screen: `https://framerusercontent.com/images/3tVOa3MM96vdz1Vo3RvmUYx6rIw.png?width=780&height=2016`
- Feature 1 & Large Feature screen: `https://framerusercontent.com/images/mibY5lhPz0z7cgOBIwNFfd5YJg.png?width=780&height=1688`
- Feature 2 & Feature 3 screen: `https://framerusercontent.com/images/APYNJDwRR7zJJczC24PwJxOgbg.png?width=780&height=1688`
- Bottom CTA screen: `https://framerusercontent.com/images/auisnsCiez81q70XU979bpn29ao.png?width=780&height=1688`
- Shader static poster fallbacks: `HyYuYfVtABQAXNgeqVVcZW72DiU.png` (Hero), `iA17pzhA0z6z0OtrKOBZOqtW22k.png` / `ybKCDvTvVNDONni6AkYWDH9c8E.png` (Feature cards), `UHTpILFocQj31Z2Zo7BZoVzGywk.png` (FAQ card).

### Testimonial Avatars (`framerusercontent.com/images/`)
1. Max Anderson: `K6sGkV1aXQtiaxTsNF1qQOjSRc.jpg`
2. Andrew Parker: `ISv7LvwTq64O7fk6CelJtQ67zg.jpg`
3. Marcus Reid: `AWD9aNB1OoxsnkOaLawFtotn8.jpg`
4. Alex Johnson: `FnkGgMYixe4AkjOGRmEXDZA94.jpg`
5. David Adams: `0Ea9ukBmHxjqhZ9CyN6HyhGnDU.jpg`
6. Tyler Brooks: `ZYclhsmBnrPme2itYWkGniNs.jpg`
7. Richard Jones: `JR1YYMqtdCpdc8OCqeNZdRiqXTE.jpg`
8. Henry Peterson: `ImdIGAMk2Kz1srHnBRX3lDZnbts.jpg`
9. James Whitfield: `pVMccWqyO2kgPMOerGzZlqIW1w.jpg`

### Vector Icons (`24×24` exact inline SVG paths extracted from module)
- Hero & Testimonial stars, Benefits (scale, ban, dumbbell), Large Feature pills (fork/knife, pie chart, bowl), Pricing Starter (fork/knife, dumbbell, clock-history, walking, flame), Pricing Pro (infinity, trend-chart, moon-sleep, sparkles, chat-dots), Footer socials (X, Instagram, YouTube).

---

## 6. Interactions & Sub-Routes
- **Navbar Links:** `FluxConvert` (`/`), `Blog` (`/blog`), `Pricing` (`/#pricing` smooth scroll), `Download` (`/download`), `Contact` (`/contact`), plus Mobile Hamburger (`=`) / Close (`×`) toggle.
- **CTAs:** Hero `Download for free` -> `/download`; Starter & Pro `Choose plan` -> `/download`; Bottom CTA `Download for free` -> `/download`.
- **Footer Links:** `Features` (`/#features`), `Pricing` (`/#pricing`), `Download` (`/download`), `Home` (`/`), `Blog` (`/blog`), `Contact` (`/contact`), `Terms` (`/legal/terms`), `Privacy` (`/legal/privacy`), Socials (`x.com`, `instagram.com`, `youtube.com`).
- **Sub-Routes Observed (`200 OK`):**
  - `/blog`: `Insights & updates` + 6 article cards.
  - `/download`: `Download Swift for free.` + `Download for IOS` & `Download for Android` buttons.
  - `/contact`: `Get in touch.` + Contact Form (`Name`, `Email`, `Subject`, `Message`, `Send message`) + 4-item FAQ block.
  - `/legal/terms` & `/legal/privacy`: Legal copy pages.
