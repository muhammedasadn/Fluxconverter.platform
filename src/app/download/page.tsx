import type { Metadata } from "next";
import { Download, Monitor, Smartphone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  ANDROID_BUILDS,
  DESKTOP_BUILDS,
  SITE_META,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download FluxConvert MediaConverter for Android (APK) and Desktop (Windows, macOS, Linux). Free and open source under GPLv3.",
};

export default function DownloadPage() {
  return (
    <div className="pt-[65px]">
      <Section ariaLabel="Download MediaConverter Applications">
        <Container className="flex flex-col items-center gap-[56px]">
          {/* Header */}
          <div className="flex flex-col items-center gap-[16px] text-center">
            <Eyebrow>Get FluxConvert</Eyebrow>
            <h1 className="preset-section-h2 max-w-[720px]">
              Download MediaConverter for free.
            </h1>
            <p className="preset-body-p max-w-[560px] text-white/60">
              Available natively on Android and Desktop (Windows, macOS, and
              Linux) — zero ads, zero tracking, 100% open source.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[12px] pt-[8px]">
              <Button href="#android" variant="white">
                <Smartphone size={18} />
                Android APK
              </Button>
              <Button href="#desktop" variant="dark">
                <Monitor size={18} />
                Desktop App
              </Button>
            </div>
          </div>

          {/* Android & Desktop Releases Grid */}
          <div className="grid w-full grid-cols-2 gap-[24px] max-[1199.98px]:grid-cols-1">
            {/* Android App Card */}
            <Card id-anchor="android" className="flex flex-col gap-[24px]">
              <div id="android" className="scroll-mt-[96px] flex items-center justify-between gap-[16px]">
                <div className="flex items-center gap-[12px]">
                  <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#1c1c1c] text-[#4bd927]">
                    <Smartphone size={22} />
                  </div>
                  <div>
                    <h2 className="font-display-cv text-[24px] font-bold tracking-[-0.03em] text-white">
                      MediaConverter Android
                    </h2>
                    <p className="preset-caption-p text-white/60">
                      Android 7.0 – 15+ (API 24–35) · Jetpack Compose M3
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_META.androidRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[4px] preset-caption-p nav-link-transition"
                >
                  Source
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="flex flex-col gap-[12px]">
                {ANDROID_BUILDS.map((build) => (
                  <a
                    key={build.id}
                    href={build.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-[16px] rounded-[16px] bg-[#1c1c1c] p-[16px] transition-colors hover:bg-[#242424] focus-visible:outline-2 focus-visible:outline-[#4bd927]"
                  >
                    <div className="flex flex-col gap-[4px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="preset-small-p font-semibold text-white">
                          {build.name}
                        </span>
                        {build.badge && (
                          <span className="rounded-full bg-[#4bd927]/15 px-[8px] py-[2px] text-[11px] font-medium text-[#4bd927]">
                            {build.badge}
                          </span>
                        )}
                      </div>
                      <span className="preset-caption-p text-white/60">
                        {build.subtitle}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-[8px] text-white/80 group-hover:text-white">
                      <span className="preset-caption-p">{build.size}</span>
                      <Download size={16} className="text-[#4bd927]" />
                    </div>
                  </a>
                ))}
              </div>
            </Card>

            {/* Desktop App Card */}
            <Card className="flex flex-col gap-[24px]">
              <div id="desktop" className="scroll-mt-[96px] flex items-center justify-between gap-[16px]">
                <div className="flex items-center gap-[12px]">
                  <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#1c1c1c] text-[#4bd927]">
                    <Monitor size={22} />
                  </div>
                  <div>
                    <h2 className="font-display-cv text-[24px] font-bold tracking-[-0.03em] text-white">
                      MediaConverter Desktop
                    </h2>
                    <p className="preset-caption-p text-white/60">
                      Windows · macOS · Linux · Tauri v2 + Rust
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_META.desktopRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[4px] preset-caption-p nav-link-transition"
                >
                  Source
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="flex flex-col gap-[12px]">
                {DESKTOP_BUILDS.map((build) => (
                  <a
                    key={build.id}
                    href={build.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-[16px] rounded-[16px] bg-[#1c1c1c] p-[16px] transition-colors hover:bg-[#242424] focus-visible:outline-2 focus-visible:outline-[#4bd927]"
                  >
                    <div className="flex flex-col gap-[4px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="preset-small-p font-semibold text-white">
                          {build.name}
                        </span>
                        {build.badge && (
                          <span className="rounded-full bg-[#4bd927]/15 px-[8px] py-[2px] text-[11px] font-medium text-[#4bd927]">
                            {build.badge}
                          </span>
                        )}
                      </div>
                      <span className="preset-caption-p text-white/60">
                        {build.subtitle}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-[8px] text-white/80 group-hover:text-white">
                      <span className="preset-caption-p">{build.size}</span>
                      <Download size={16} className="text-[#4bd927]" />
                    </div>
                  </a>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex items-center gap-[8px] preset-caption-p text-white/60">
            <ShieldCheck size={16} className="text-[#4bd927]" />
            <span>
              Official installers are published via GitHub Releases and verified
              GPLv3 builds.
            </span>
          </div>
        </Container>
      </Section>
    </div>
  );
}
