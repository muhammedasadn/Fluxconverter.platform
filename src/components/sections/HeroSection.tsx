"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { StarFillIcon } from "@/components/ui/Icons";
import { DeviceMockup } from "@/components/three/DeviceMockup";
import { HERO_CONTENT } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import {
  heroAppearVariants,
} from "@/lib/motion";

const LiquidGradient = dynamic(
  () =>
    import("@/components/three/LiquidGradient").then((m) => m.LiquidGradient),
  { ssr: false }
);

const HERO_SHADER_COLORS = [
  "rgb(71, 71, 71)",
  "rgb(12, 12, 12)",
  "rgb(61, 61, 61)",
  "rgb(0, 0, 0)",
  "rgb(0, 0, 0)",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 809.98px)");
  const reducedMotion = useReducedMotionPreference();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="hero-mask relative flex w-full flex-col items-center justify-start overflow-hidden bg-black pt-[140px] pr-[64px] pb-[500px] pl-[64px] max-[1199.98px]:px-[32px] max-[809.98px]:px-[24px] max-[809.98px]:pt-[124px] max-[809.98px]:pb-[300px]"
    >
      {/* Hero Static Poster (permanent LCP node) + LiquidGradient WebGL2 Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/assets/shaders/hero-poster.png"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 809px) 100vw, 1440px"
          className="object-cover"
        />
        <LiquidGradient
          colors={HERO_SHADER_COLORS}
          seed={648}
          speed={0.32}
          scale={0.44}
          turbAmp={0.6}
          turbFreq={0.1}
          turbIter={7}
          waveFreq={3.8}
          ditherMode={0}
          dither={0.05}
          exposure={1.1}
          contrast={1.1}
          saturation={1}
          posterSrc="/assets/shaders/hero-poster.png"
          priority
          className="absolute inset-0"
        />
      </div>

      {/* Hero Foreground Stack */}
      <div className="relative z-10 flex w-full max-w-[1100px] flex-col items-center gap-[32px] max-[809.98px]:gap-[24px]">
        {/* Rating Tag */}
        <motion.div
          variants={heroAppearVariants(30, 0.1)}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          className="inline-flex items-center gap-[6px] preset-small-p text-white"
        >
          <span>{HERO_CONTENT.ratingScore}</span>
          <StarFillIcon size={16} className="text-[#4bd927]" />
          <span>{HERO_CONTENT.ratingLabel}</span>
        </motion.div>

        {/* Headline + Subtitle (kept opaque on initial paint for instant LCP) */}
        <motion.div
          initial={reducedMotion ? false : { y: 18 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 50, mass: 1, delay: 0.1 }}
          className="flex flex-col items-center gap-[20px] text-center max-[809.98px]:gap-[16px]"
        >
          <h1 className="preset-hero-h1 max-w-[820px] text-balance">
            {HERO_CONTENT.headline}
          </h1>
          <p className="preset-body-p max-w-[540px] text-white/80">
            {HERO_CONTENT.subtitle}
          </p>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          variants={heroAppearVariants(48, 0.3)}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          className="pt-[4px]"
        >
          <Button href={HERO_CONTENT.ctaHref} variant="dark">
            {HERO_CONTENT.ctaLabel}
          </Button>
        </motion.div>
      </div>

      {/* Hero 3D iPhone 17 Pro Mockup */}
      <motion.div
        variants={heroAppearVariants(48, 0.4)}
        initial={reducedMotion ? false : "hidden"}
        animate="visible"
        style={reducedMotion ? undefined : { y: phoneParallaxY }}
        className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 top-[555px] max-[1199.98px]:top-[535px] max-[809.98px]:top-[465px]"
      >
        <DeviceMockup
          angle="right"
          orientation="vertical"
          scale={isMobile ? 0.65 : 1.05}
          screenSrc={HERO_CONTENT.screenSrc}
          screenAlt={HERO_CONTENT.screenAlt}
          priority
        />
      </motion.div>
    </section>
  );
}
