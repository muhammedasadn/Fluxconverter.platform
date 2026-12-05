"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { StarFillIcon } from "@/components/ui/Icons";
import { TESTIMONIALS_HEADER, TESTIMONIALS_LIST } from "@/data/siteContent";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const reducedMotion = useReducedMotionPreference();

  return (
    <Section id="testimonials" ariaLabel="Testimonials">
      <Container className="flex flex-col items-center gap-[48px]">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants(0)}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col items-center gap-[16px] text-center"
        >
          <Eyebrow>{TESTIMONIALS_HEADER.eyebrow}</Eyebrow>
          <h2 className="preset-section-h2">{TESTIMONIALS_HEADER.title}</h2>
          <p className="preset-body-p max-w-[560px] text-white/60">
            {TESTIMONIALS_HEADER.description}
          </p>
        </motion.div>

        {/* 3x3 Desktop, 2-col Tablet, 3 Cards Mobile */}
        <div className="grid w-full grid-cols-3 gap-[18px] max-[1199.98px]:grid-cols-2 max-[809.98px]:grid-cols-1">
          {TESTIMONIALS_LIST.map((item, idx) => {
            const hideOnMobile = idx >= 3;
            const delay = (idx % 3) * 0.1;

            return (
              <motion.div
                key={item.id}
                variants={fadeUpVariants(delay)}
                initial={reducedMotion ? false : "hidden"}
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className={cn(
                  "flex",
                  hideOnMobile && "max-[809.98px]:hidden"
                )}
              >
                <Card
                  padding="compact"
                  className="flex w-full flex-col justify-between gap-[24px]"
                >
                  <div className="flex flex-col gap-[16px]">
                    {/* 5 Green Stars */}
                    <div
                      role="img"
                      className="flex items-center gap-[4px] text-[#4bd927]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <StarFillIcon key={starIdx} size={16} />
                      ))}
                    </div>

                    <p className="preset-quote-h4">{item.quote}</p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-[12px]">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      width={40}
                      height={40}
                      className="h-[40px] w-[40px] rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="preset-small-p text-white">
                        {item.author}
                      </span>
                      <span className="preset-caption-p text-white/60">
                        {item.role}
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
