import { BenefitsSection } from "@/components/marketing/benefits";
import { FaqSection } from "@/components/marketing/faq";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { FinalCta } from "@/components/marketing/final-cta";
import {
  LmsFeatureCta,
  PlannerCta,
  PortfolioCta,
} from "@/components/marketing/feature-ctas";
import { Hero } from "@/components/marketing/hero";
import { PricingSection } from "@/components/marketing/pricing";
import { SiteJsonLd } from "@/components/marketing/site-json-ld";
import { StatsSection } from "@/components/marketing/stats";
import { TestimonialsSection } from "@/components/marketing/testimonials";

export default function HomePage() {
  return (
    <>
      <SiteJsonLd />
      <Hero />
      <StatsSection />
      <LmsFeatureCta />
      <PortfolioCta />
      <PlannerCta />
      <FeatureGrid />
      <BenefitsSection />
      <PricingSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
