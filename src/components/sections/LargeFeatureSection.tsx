"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Badge } from "@/components/ui/Badge";
import {
  PieChartIcon,
  PowerIcon,
  SparklesIcon,
} from "@/components/ui/Icons";
import { DeviceMockup } from "@/components/three/DeviceMockup";
import { LARGE_FEATURE_CONTENT } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import {
  VIEWPORT_ONCE,
  deviceShiftVariants,
  fadeUpVariants,
} from "@/lib/motion";

function PillIcon({ type }: { type: "formats" | "offline" | "shield" }) {
  if (type === "formats") return <PowerIcon size={18} />;
  if (type === "offline") return <PieChartIcon size={18} />;
  return <SparklesIcon size={18} />;
}

export function LargeFeatureSection() {
  const isMobile = useMediaQuery("(max-width: 809.98px)");
  const isTablet = useMediaQuery(
    "(min-width: 810px) and (max-width: 1199.98px)"
  );
  const reducedMotion = useReducedMotionPreference();

  const horizontalScale = isTablet ? 0.72 : 0.8;

  return (
    <Section id="main-feature" ariaLabel="Main Feature">
      <Container className="flex flex-col items-center gap-[32px]">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants(0)}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col items-center gap-[16px] text-center"
        >
          <Eyebrow>{LARGE_FEATURE_CONTENT.eyebrow}</Eyebrow>
          <h2 className="preset-section-h2 max-w-[780px] text-balance">
            {LARGE_FEATURE_CONTENT.title}
          </h2>
          <p className="preset-body-p max-w-[560px] text-white/60">
            {LARGE_FEATURE_CONTENT.description}
          </p>
        </motion.div>

        {/* Horizontal Phone on Desktop/Tablet, Upright Straight Phone on Mobile */}
        <motion.div
          variants={deviceShiftVariants(32)}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex w-full justify-center py-[12px]"
        >
          {isMobile ? (
            <DeviceMockup
              angle="straight"
              orientation="vertical"
              scale={0.72}
              screenSrc={LARGE_FEATURE_CONTENT.screenSrc}
              screenAlt={LARGE_FEATURE_CONTENT.screenAlt}
            />
          ) : (
            <DeviceMockup
              angle="right"
              orientation="horizontal"
              scale={horizontalScale}
              screenSrc={LARGE_FEATURE_CONTENT.screenSrc}
              screenAlt={LARGE_FEATURE_CONTENT.screenAlt}
            />
          )}
        </motion.div>

        {/* 3 Feature Pill Badges */}
        <motion.div
          variants={fadeUpVariants(0.1)}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-wrap items-center justify-center gap-[12px] max-[809.98px]:flex-col"
        >
          {LARGE_FEATURE_CONTENT.pills.map((pill) => (
            <Badge key={pill.id} icon={<PillIcon type={pill.icon} />}>
              {pill.label}
            </Badge>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
