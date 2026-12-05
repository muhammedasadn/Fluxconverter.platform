"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { DeviceMockup } from "@/components/three/DeviceMockup";
import { FEATURES_CONTENT } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import {
  VIEWPORT_ONCE,
  deviceShiftVariants,
  fadeUpVariants,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const LiquidGradient = dynamic(
  () =>
    import("@/components/three/LiquidGradient").then((m) => m.LiquidGradient),
  { ssr: false }
);

export const AMBER_SHADER_COLORS = [
  "rgb(12, 8, 5)",
  "rgb(36, 18, 8)",
  "rgb(107, 47, 16)",
  "rgb(240, 169, 107)",
  "rgb(20, 10, 6)",
];

export function FeaturesSection() {
  const isMobile = useMediaQuery("(max-width: 809.98px)");
  const reducedMotion = useReducedMotionPreference();

  return (
    <Section id="features" ariaLabel="Features">
      <Container className="flex flex-col gap-[64px] max-[1199.98px]:gap-[80px] max-[809.98px]:gap-[64px]">
        {FEATURES_CONTENT.map((feature, index) => {
          const isReversedOnDesktop = index % 2 === 1;
          const isTopFade = feature.fadePosition === "top";

          return (
            <div
              key={feature.id}
              className="grid grid-cols-2 items-center gap-[48px] max-[1199.98px]:grid-cols-1 max-[1199.98px]:gap-[32px]"
            >
              {/* Phone Shader Card */}
              <div
                className={cn(
                  "relative mx-auto aspect-[1.07789] w-full max-w-[526px] overflow-hidden rounded-[24px] bg-[#141414] card-ring",
                  isReversedOnDesktop
                    ? "min-[1200px]:order-2 max-[1199.98px]:order-2"
                    : "min-[1200px]:order-1 max-[1199.98px]:order-2"
                )}
              >
                {/* Static fallback under WebGL2 canvas */}
                <Image
                  src={feature.shaderPoster}
                  alt=""
                  fill
                  aria-hidden="true"
                  sizes="(max-width: 809px) 100vw, 526px"
                  className="shader-radial-mask pointer-events-none object-cover opacity-80"
                />

                {/* Amber LiquidGradient Shader */}
                <div className="shader-radial-mask pointer-events-none absolute inset-0 z-0">
                  <LiquidGradient
                    colors={AMBER_SHADER_COLORS}
                    seed={674}
                    speed={0.2}
                    scale={0.62}
                    turbAmp={0.55}
                    turbFreq={0.12}
                    turbIter={8}
                    waveFreq={1.6}
                    ditherMode={2}
                    dither={0.04}
                    exposure={1.1}
                    contrast={1.2}
                    saturation={1.15}
                    posterSrc={feature.shaderPoster}
                  />
                </div>

                {/* 3D Device Mockup */}
                <motion.div
                  variants={deviceShiftVariants(isTopFade ? -32 : 32)}
                  initial={reducedMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className={cn(
                    "pointer-events-none absolute left-1/2 z-10 -translate-x-1/2",
                    isTopFade
                      ? "bottom-[42px] max-[809.98px]:bottom-[28px]"
                      : "top-[48px] max-[809.98px]:top-[32px]"
                  )}
                >
                  <DeviceMockup
                    angle={feature.mockupAngle}
                    orientation="vertical"
                    scale={isMobile ? 0.65 : 0.88}
                    screenSrc={feature.screenSrc}
                    screenAlt={feature.screenAlt}
                  />
                </motion.div>

                {/* 207px Gradient Fade Mask Overlay */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 z-20 h-[207px] rounded-[12px]",
                    isTopFade ? "top-0" : "bottom-0"
                  )}
                  style={{
                    background: isTopFade
                      ? "linear-gradient(180deg, #141414 0%, rgba(20, 20, 20, 0) 53.6402%)"
                      : "linear-gradient(180deg, rgba(20, 20, 20, 0) 52.973%, #141414 100%)",
                  }}
                />
              </div>

              {/* Feature Text Content */}
              <motion.div
                variants={fadeUpVariants(0)}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className={cn(
                  "flex flex-col gap-[16px] max-[1199.98px]:mx-auto max-[1199.98px]:w-full max-[1199.98px]:max-w-[526px]",
                  isReversedOnDesktop
                    ? "min-[1200px]:order-1 max-[1199.98px]:order-1"
                    : "min-[1200px]:order-2 max-[1199.98px]:order-1"
                )}
              >
                <Eyebrow>{feature.eyebrow}</Eyebrow>
                <h2 className="preset-feature-h2">{feature.title}</h2>
                <p className="preset-body-p max-w-[460px] text-white/60">
                  {feature.description}
                </p>
              </motion.div>
            </div>
          );
        })}
      </Container>
    </Section>
  );
}
