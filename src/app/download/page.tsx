import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { DownloadCatalogClient } from "@/components/sections/DownloadCatalogClient";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download FluxConvert MediaConverter for Android (APK) and Desktop (Windows, macOS, Linux). Free and open source under GPLv3.",
};

export default function DownloadPage() {
  return (
    <div className="pt-[65px]">
      <Section ariaLabel="Download MediaConverter Applications">
        <Container className="flex flex-col items-center gap-[40px]">
          {/* Header */}
          <div className="flex flex-col items-center gap-[16px] text-center">
            <Eyebrow>Get FluxConvert</Eyebrow>
            <h1 className="preset-section-h2 max-w-[720px]">
              Download MediaConverter for free.
            </h1>
            <p className="preset-body-p max-w-[560px] text-white/60">
              Available natively on Android and Desktop (Windows, macOS, and
              Linux) — zero ads, zero tracking, instant direct installer download.
            </p>
          </div>

          <DownloadCatalogClient />

          <div className="w-full rounded-[20px] bg-[#141414] card-ring p-[20px] flex flex-col gap-[8px]">
            <div className="flex items-center gap-[8px] preset-small-p font-semibold text-white">
              <ShieldCheck size={18} className="text-[#4bd927]" />
              <span>Installing on Windows or Android</span>
            </div>
            <p className="preset-caption-p text-white/60">
              Official builds are compiled transparently from open-source GPLv3 repositories on GitHub Releases. If Windows Defender SmartScreen displays &ldquo;Windows protected your PC&rdquo; on preview builds, click <strong className="text-white/90">More info</strong> and then <strong className="text-white/90">Run anyway</strong>.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
