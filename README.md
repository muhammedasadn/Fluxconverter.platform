# Fluxconverter.platform

Official Next.js web platform and download hub for the open-source **FluxConvert / MediaConverter** applications across **Android** and **Desktop** (Windows, macOS, Linux).

## Applications Featured
- **MediaConverter Android** ([github.com/muhammedasadn/mediaconverter](https://github.com/muhammedasadn/mediaconverter)) — Jetpack Compose Material 3 downloader, gallery saver, stream player, and offline FFmpeg converter.
- **MediaConverter Desktop** ([github.com/muhammedasadn/mediaconverter-desktop](https://github.com/muhammedasadn/mediaconverter-desktop)) — Ultra-light Tauri v2 + Rust desktop downloader & 100% offline FFmpeg converter.

## Tech Stack
- Next.js 16 (App Router) · React 19 · TypeScript (`strict: true`) · Tailwind CSS v4
- Framer Motion (`motion.ts` springs) · Native WebGL2 `LiquidGradient` shaders · CSS `matrix3d` 3D iPhone 17 Pro mockups
- Lucide React + exact inline vector icons · Local `Inter Display` `.woff2` typography

## Documentation
- **[Free Hosting & Deployment Guide](docs/HOSTING.md)** — How to host on Vercel, Netlify, or Cloudflare for \$0/month + GitHub Releases setup.
- **[Site Inspection](docs/INSPECTION.md)** — Design tokens, animations, and shader specifications.
- **[Architecture Plan](docs/PLAN.md)** — Component tree and project structure.
- **[Engineering Decisions](docs/DECISIONS.md)** — WebGL2 & dependency decisions.
- **[QA Report](docs/QA_REPORT.md)** — Build, responsive verification, and Lighthouse scores (`95 / 100 / 100 / 100`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
