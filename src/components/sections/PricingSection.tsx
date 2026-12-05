"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import {
  ChatIcon,
  HistoryIcon,
  InfinityIcon,
  PieChartIcon,
  PowerIcon,
  RunnerIcon,
  ScaleIcon,
  SparklesIcon,
  TrendChartIcon,
} from "@/components/ui/Icons";
import {
  APP_EDITIONS,
  PRICING_HEADER,
  type AppEditionPlan,
} from "@/data/siteContent";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

function EditionIcon({
  icon,
}: {
  icon: AppEditionPlan["features"][number]["icon"];
}) {
  const cls = "text-[#4bd927] shrink-0";
  switch (icon) {
    case "video":
      return <PowerIcon size={20} className={cls} />;
    case "offline":
      return <PieChartIcon size={20} className={cls} />;
    case "history":
      return <HistoryIcon size={20} className={cls} />;
    case "player":
      return <RunnerIcon size={20} className={cls} />;
    case "shield":
      return <ScaleIcon size={20} className={cls} />;
    case "desktop":
      return <InfinityIcon size={20} className={cls} />;
    case "analytics":
      return <TrendChartIcon size={20} className={cls} />;
    case "trim":
      return <HistoryIcon size={20} className={cls} />;
    case "sparkles":
      return <SparklesIcon size={20} className={cls} />;
    case "updater":
      return <ChatIcon size={20} className={cls} />;
  }
}

export function PricingSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <Section id="pricing" ariaLabel="Applications and Downloads">
      <Container className="flex flex-col items-center gap-[48px]">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants(0)}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col items-center gap-[16px] text-center"
        >
          <Eyebrow>{PRICING_HEADER.eyebrow}</Eyebrow>
          <h2 className="preset-section-h2">{PRICING_HEADER.title}</h2>
          <p className="preset-body-p max-w-[540px] text-white/60">
            {PRICING_HEADER.description}
          </p>
        </motion.div>

        {/* 2-Card Editions Grid (max-w-800px matching reference) */}
        <div className="grid w-full max-w-[800px] grid-cols-2 gap-[24px] max-[809.98px]:grid-cols-1">
          {APP_EDITIONS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              variants={fadeUpVariants(idx * 0.1)}
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="flex flex-col rounded-[24px] bg-[#141414] card-ring p-[8px]"
            >
              {/* Elevated Top Surface (#1c1c1c) */}
              <div className="flex flex-col gap-[24px] rounded-[18px] bg-[#1c1c1c] p-[24px]">
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-display-cv text-[26px] font-bold leading-[1.2] tracking-[-0.03em] text-white">
                    {plan.name}
                  </h3>
                  <p className="preset-small-p text-white/60">{plan.subtitle}</p>
                </div>

                <div className="flex items-baseline gap-[6px]">
                  <span className="preset-feature-h2">{plan.price}</span>
                  <span className="preset-small-p text-white/60">
                    {plan.period}
                  </span>
                </div>

                <Button href={plan.ctaHref} variant="white" fullWidth>
                  {plan.ctaLabel}
                </Button>
              </div>

              {/* Bottom Feature List */}
              <div className="flex flex-col gap-[18px] p-[24px]">
                <p className="preset-small-p font-semibold text-white">
                  {plan.includedTitle}
                </p>
                <ul className="flex flex-col gap-[12px]">
                  {plan.features.map((feat) => (
                    <li
                      key={feat.text}
                      className="flex items-center gap-[8px]"
                    >
                      <EditionIcon icon={feat.icon} />
                      <span className="preset-small-p text-white/75">
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fineprint */}
        <p className="preset-caption-p text-center text-white/60">
          {PRICING_HEADER.fineprint}
        </p>
      </Container>
    </Section>
  );
}
