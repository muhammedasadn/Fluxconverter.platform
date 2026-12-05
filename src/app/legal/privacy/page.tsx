import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for FluxConvert and MediaConverter applications.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-[65px]">
      <Section ariaLabel="Privacy policy">
        <Container size="narrow" className="flex flex-col gap-[24px]">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="preset-section-h2">Privacy policy</h1>
          <p className="preset-caption-p text-white/60">
            Last updated: December 5, 2026
          </p>
          <div className="flex flex-col gap-[16px] preset-body-p text-white/75">
            <p>
              FluxConvert MediaConverter runs media extraction and FFmpeg
              conversion locally on your Android device or desktop computer. No
              files, URLs, or conversion histories are uploaded to our servers.
            </p>
            <p>
              Both applications ship with zero ads, zero third-party analytics,
              and optional Incognito Mode and HTTP/SOCKS5 proxy isolation.
            </p>
            <p>
              If you submit an inquiry via our Contact form, your name, email,
              and message are used solely to respond to your request.
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
