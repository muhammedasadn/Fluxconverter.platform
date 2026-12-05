"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { PowerIcon, RunnerIcon, ScaleIcon } from "@/components/ui/Icons";
import { DeviceMockup } from "@/components/three/DeviceMockup";
import { BENEFITS_CONTENT } from "@/data/siteContent";
import {
  VIEWPORT_ONCE,
  deviceShiftVariants,
  fadeUpVariants,
} from "@/lib/motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

function BenefitIcon({ type }: { type: "scale" | "ban" | "dumbbell" }) {
  if (type === "scale") return <ScaleIcon size={32} className="text-[#4bd927]" />;
  if (type === "ban") return <RunnerIcon size={32} className="text-[#4bd927]" />;
  return <PowerIcon size={32} className="text-[#4bd927]" />;
}

export function BenefitsSection() {
  const reducedMotion = useReducedMotionPreference();
  const topCards = BENEFITS_CONTENT.filter((b) => !b.wide);
  const wideCard = BENEFITS_CONTENT.find((b) => b.wide);

  return (
    <section
      id="benefits"
      aria-label="Benefits"
      className="relative flex w-full flex-col items-center justify-center px-[64px] pt-[24px] pb-[80px] max-[1199.98px]:px-[32px] max-[809.98px]:px-[24px] max-[809.98px]:pb-[64px]"
    >
      <div className="grid w-full max-w-[1100px] grid-cols-2 gap-[18px] max-[809.98px]:grid-cols-1">
        {topCards.map((item, idx) => (
          <motion.div
            key={item.id}
            variants={fadeUpVariants(idx * 0.08)}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex"
          >
            <Card className="flex w-full flex-col justify-between gap-[150px] max-[809.98px]:gap-[80px]">
              <BenefitIcon type={item.icon} />
              <h2 className="preset-benefit-h3">
                {item.title} {item.description}
              </h2>
            </Card>
          </motion.div>
        ))}

        {wideCard && (
          <motion.div
            variants={fadeUpVariants(0.1)}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="col-span-2 max-[809.98px]:col-span-1"
          >
            <Card className="relative flex min-h-[380px] flex-row items-stretch justify-between overflow-hidden max-[809.98px]:min-h-0">
              <div className="relative z-10 flex max-w-[540px] flex-col justify-between gap-[150px] max-[1199.98px]:max-w-[390px] max-[809.98px]:max-w-none max-[809.98px]:gap-[80px]">
                <BenefitIcon type={wideCard.icon} />
                <h2 className="preset-benefit-h3">
                  {wideCard.title}
                  <br />
                  {wideCard.description}
                </h2>
              </div>

              {/* Tilted Left iPhone Mockup (Desktop & Tablet only, matching reference) */}
              <motion.div
                variants={deviceShiftVariants(32)}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="pointer-events-none absolute top-[28px] right-[32px] hidden min-[810px]:block max-[1199.98px]:right-[-48px]"
              >
                <DeviceMockup
                  angle="left"
                  orientation="vertical"
                  scale={0.86}
                  screenSrc="/assets/screens/screen-history.jpg"
                  screenAlt="MediaConverter downloads history and queue screen"
                />
              </motion.div>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}
