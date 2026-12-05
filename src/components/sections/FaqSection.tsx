"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AMBER_SHADER_COLORS } from "@/components/sections/FeaturesSection";
import { FAQ_CONTENT } from "@/data/siteContent";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

const LiquidGradient = dynamic(
  () =>
    import("@/components/three/LiquidGradient").then((m) => m.LiquidGradient),
  { ssr: false }
);

export function FaqSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <Section id="faq" ariaLabel="Frequently asked questions">
      <Container className="grid grid-cols-2 items-start gap-[48px] max-[1199.98px]:grid-cols-1 max-[1199.98px]:gap-[40px]">
        {/* Left Amber Shader Logo Card */}
        <motion.div
          variants={fadeUpVariants(0)}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative flex h-[662px] w-full items-center justify-center overflow-hidden rounded-[24px] bg-[#141414] card-ring max-[1199.98px]:h-[450px] max-[809.98px]:h-[300px]"
        >
          <Image
            src="/assets/shaders/faq-poster.png"
            alt=""
            fill
            aria-hidden="true"
            sizes="(max-width: 1199px) 100vw, 526px"
            className="shader-radial-mask pointer-events-none object-cover opacity-80"
          />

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
              posterSrc="/assets/shaders/faq-poster.png"
            />
          </div>

          <div className="relative z-10 flex h-[86px] w-[86px] items-center justify-center overflow-hidden rounded-[16px] bg-black shadow-2xl">
            <Image
              src="/assets/brand/logo.png"
              alt="FluxConvert mark"
              width={86}
              height={86}
              className="h-[86px] w-[86px] object-contain"
            />
          </div>
        </motion.div>

        {/* Right FAQ Heading & Q&A Stack */}
        <div className="flex flex-col gap-[32px]">
          <motion.div
            variants={fadeUpVariants(0)}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col gap-[12px]"
          >
            <Eyebrow>{FAQ_CONTENT.eyebrow}</Eyebrow>
            <h2 className="preset-benefit-h3">{FAQ_CONTENT.title}</h2>
          </motion.div>

          <div className="flex flex-col">
            {FAQ_CONTENT.items.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={fadeUpVariants(idx * 0.06)}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="flex flex-col gap-[10px] border-b border-white/[0.08] py-[24px] last:border-b-0 last:pb-0"
              >
                <h3 className="preset-card-p font-semibold text-white">
                  {item.question}
                </h3>
                <p className="preset-small-p text-white/60">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
