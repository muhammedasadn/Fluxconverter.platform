# Free Hosting & Deployment Guide — FluxConvert Platform

This guide covers **100% free** platforms to host the FluxConvert Next.js 16 website (`src/`, `/download`, `/blog`, `/contact`, `/api/contact`, `/sitemap.xml`) and distribute your **MediaConverter Android** & **Desktop** installers on the internet at **\$0/month**.

---

## 1. Where to Host for Free (Comparison)

| Platform | Free Tier Limits | Next.js 16 Support | `/api/contact` & `next/image` | Custom Domain + Free SSL | Best For |
|---|---|---|---|---|---|
| **Vercel (Hobby)** *(Recommended)* | 100 GB bandwidth/mo, unlimited deployments, serverless functions | **Native (1st-party)** — zero config | **Yes** (`next/image` + Serverless API routes built-in) | **Yes** (auto HTTPS) | **Best overall** for Next.js 16 App Router |
| **Netlify (Starter)** | 100 GB bandwidth/mo, 300 build mins/mo | **Good** (via `@netlify/plugin-nextjs`) | **Yes** (Edge/Serverless adapter) | **Yes** (auto HTTPS) | Solid Vercel alternative |
| **Cloudflare Workers / Pages** | Unlimited bandwidth, 100k req/day | **Requires `@opennextjs/cloudflare`** | Requires OpenNext adapter & image loader config | **Yes** (auto HTTPS) | High-traffic static/edge sites |
| **GitHub Releases** *(Installers)* | **Unlimited** release downloads (up to 2 GB/file) | N/A (Binary hosting) | N/A | N/A | **Already wired** for APK / `.exe` / `.dmg` / `.AppImage` |

> **Recommendation:** Use **Vercel (Hobby Plan — Free)** for the Next.js website + **GitHub Releases (Free)** for your Android APK and Desktop `.exe`/`.msi`/`.dmg`/`.AppImage` binaries (already linked on `/download`).

---

## 2. Step-by-Step: Host on Vercel (100% Free)

### Prerequisites
- Your code pushed to GitHub (`https://github.com/muhammedasadn/Fluxconverter.platform`).
- A free Vercel account signed in with GitHub at [vercel.com](https://vercel.com).

### Step 1 — Import the GitHub Repository
1. Go to [vercel.com/new](https://vercel.com/new) and log in with **Continue with GitHub**.
2. Find **`muhammedasadn/Fluxconverter.platform`** in the repository list and click **Import**.

### Step 2 — Configure Project Settings
Vercel automatically detects Next.js. Verify these exact settings:
- **Framework Preset:** `Next.js`
- **Root Directory:** `./` *(leave as root)*
- **Build Command:** `npm run build` *(default)*
- **Output Directory:** `.next` *(default)*
- **Install Command:** `npm install` *(default)*
- **Node.js Version:** `20.x` or `22.x` *(Project Settings → General → Node.js Version)*

### Step 3 — Add Environment Variables (Free Contact Form Notifications)
The `/contact` page submits validated messages to `POST /api/contact`, which forwards them to `CONTACT_WEBHOOK_URL` if set. You can hook this up for **\$0** using any of these free options:

- **Option A — Discord Webhook (Instant & Free, Recommended):**
  1. Open your Discord server → **Server Settings → Integrations → Webhooks → New Webhook** → **Copy Webhook URL**.
  2. Note: Discord webhooks expect a `content` field; if you want rich Discord/Slack/email forwarding without modifying code, use **Make.com**, **Pipedream**, or **Formspree** below, or point directly to a webhook receiver.
- **Option B — Pipedream / Make / n8n Free Webhook → Email/Telegram:**
  1. Create a free HTTP Trigger workflow on [pipedream.com](https://pipedream.com) or [make.com](https://www.make.com).
  2. Copy the generated webhook URL (`https://...`).
  3. Add it in Vercel under **Environment Variables**:
     - **Key:** `CONTACT_WEBHOOK_URL`
     - **Value:** `https://your-webhook-url`
     - **Environments:** Production, Preview, Development
- **Option C — Leave Unset:** `/api/contact` still validates inputs and returns `200 OK` without crashing.

### Step 4 — Deploy
1. Click **Deploy**.
2. Wait ~45–60 seconds for Turbopack + Next.js to build all 12 routes (`/`, `/download`, `/blog`, `/contact`, `/legal/terms`, `/legal/privacy`, `/api/contact`, `/sitemap.xml`).
3. Once finished, your site is immediately live on a free HTTPS URL like:
   `https://fluxconverter-platform.vercel.app`

### Step 5 — Automatic Updates (`git push` → Live)
Every time you push commits to the `main` branch on GitHub:
```powershell
git add .
git commit -m "Update release version or copy"
git push origin main
```
Vercel automatically rebuilds and publishes the updated site within ~1 minute. Pull requests automatically get free **Preview URLs**.

---

## 3. Optional: Connect a Free or Custom Domain

1. In your Vercel project, go to **Settings → Domains**.
2. Add your domain (e.g., `fluxconvert.app` or a subdomain like `app.yourdomain.com`).
3. Update your DNS records at your domain registrar (e.g., Cloudflare DNS, Namecheap, Porkbun):
   - **Apex domain (`@`):** `A` record → `76.76.21.21`
   - **Subdomain (`www`):** `CNAME` record → `cname.vercel-dns.com`
4. Vercel automatically issues and renews a free Let's Encrypt **SSL/TLS certificate** (`https://`).
5. Update `siteUrl` in `src/data/siteContent.ts` and `metadataBase` in `src/app/layout.tsx` to match your live domain so Open Graph tags and `/sitemap.xml` use your real public URL.

---

## 4. Alternative Free Host: Netlify

If you prefer Netlify instead of Vercel:
1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project → GitHub**.
2. Select **`muhammedasadn/Fluxconverter.platform`**.
3. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` (Netlify automatically installs `@netlify/plugin-nextjs`)
4. Add `CONTACT_WEBHOOK_URL` under **Site configuration → Environment variables**, then click **Deploy site**.

---

## 5. How Application Downloads Work (Free Unlimited Hosting)

Your `/download` page and Home CTA buttons are already wired to your official GitHub repositories:
- **MediaConverter Android:** `https://github.com/muhammedasadn/mediaconverter/releases/latest`
- **MediaConverter Desktop:** `https://github.com/muhammedasadn/mediaconverter-desktop/releases/latest`

### Publishing New App Versions
Whenever you publish a tagged release in either app repository:
```bash
git tag v1.3.0
git push origin main --tags
```
GitHub Actions builds your Android APKs (`arm64-v8a`, `x86_64`, `armeabi-v7a`, `universal`) and Desktop installers (`.exe`, `.msi`, `.dmg`, `.AppImage`, `.deb`), and `/download` automatically routes users to the `/releases/latest` page for **\$0** with unlimited download bandwidth.

> **Tip:** To update the version badge shown on `/download` (currently `v1.2.0` on Windows), edit `DESKTOP_BUILDS` in `src/data/siteContent.ts` and push to `main`.

---

## 6. Local Production Verification Checklist

Before pushing major changes, verify locally:
```powershell
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
Open `http://localhost:3000` and verify `/`, `/download`, `/blog`, `/contact`, `/legal/terms`, `/legal/privacy`, and `/sitemap.xml`.
