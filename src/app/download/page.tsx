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

          <div className="flex items-center gap-[8px] preset-caption-p text-white/60">
            <ShieldCheck size={16} className="text-[#4bd927]" />
            <span>
              Downloads start directly on FluxConvert with automatic latest
              release resolution (GPLv3).
            </span>
          </div>
        </Container>
      </Section>
    </div>
  );
}
