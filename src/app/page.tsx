import { HeroSection } from "@/components/sections/HeroSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { LargeFeatureSection } from "@/components/sections/LargeFeatureSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BottomCtaSection } from "@/components/sections/BottomCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <FeaturesSection />
      <LargeFeatureSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <BottomCtaSection />
    </>
  );
}
