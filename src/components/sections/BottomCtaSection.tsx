"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { DeviceMockup } from "@/components/three/DeviceMockup";
import { BOTTOM_CTA_CONTENT } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import {
  SPRING_CTA_CARD,
  VIEWPORT_CTA,
  deviceShiftVariants,
} from "@/lib/motion";

export function BottomCtaSection() {
  const isMobile = useMediaQuery("(max-width: 809.98px)");
  const reducedMotion = useReducedMotionPreference();

  return (
    <Section ariaLabel="Get started">
      <Container>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CTA}
          transition={SPRING_CTA_CARD}
          className="relative flex w-full flex-col items-center overflow-hidden rounded-[32px] bg-[#141414] card-ring pt-[80px] pr-[64px] pb-[450px] pl-[64px] text-center max-[1199.98px]:px-[32px] max-[809.98px]:rounded-[24px] max-[809.98px]:pt-[48px] max-[809.98px]:pr-[24px] max-[809.98px]:pb-[235px] max-[809.98px]:pl-[24px]"
        >
          <div className="relative z-10 flex flex-col items-center gap-[20px]">
            <Eyebrow>{BOTTOM_CTA_CONTENT.eyebrow}</Eyebrow>
            <h2 className="preset-cta-h2 max-w-[660px] text-balance">
              {BOTTOM_CTA_CONTENT.title}
            </h2>
            <p className="preset-body-p max-w-[500px] text-white/60">
              {BOTTOM_CTA_CONTENT.description}
            </p>
            <div className="flex flex-col items-center gap-[12px] pt-[8px]">
              <Button href={BOTTOM_CTA_CONTENT.ctaHref} variant="white">
                {BOTTOM_CTA_CONTENT.ctaLabel}
              </Button>
              <span className="preset-caption-p text-white/60">
                {BOTTOM_CTA_CONTENT.microCaption}
              </span>
            </div>
          </div>

          {/* Clipped Tilted Phone Mockup */}
          <motion.div
            variants={deviceShiftVariants(64)}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_CTA}
            className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 top-[430px] max-[809.98px]:top-[370px]"
          >
            <DeviceMockup
              angle="right"
              orientation="vertical"
              scale={isMobile ? 0.65 : 1.05}
              screenSrc={BOTTOM_CTA_CONTENT.screenSrc}
              screenAlt={BOTTOM_CTA_CONTENT.screenAlt}
            />
          </motion.div>

          {/* Bottom 30% Card Fade Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[30%]"
            style={{
              background:
                "linear-gradient(180deg, rgba(20, 20, 20, 0) 52.973%, #141414 100%)",
            }}
          />
        </motion.div>
      </Container>
    </Section>
  );
}
