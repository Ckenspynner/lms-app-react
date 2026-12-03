import { Sparkles } from "lucide-react";
import type { Metadata } from "next";

import { ProductHeader } from "@/components/layout/product-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { PlannerForm } from "@/components/planner/planner-form";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Try Learning Plan Generator",
  description:
    "Generate a structured, professional TVET learning plan from your curriculum in seconds.",
  path: "/try-planner",
});

const plannerLogin = "https://tvetschoolms.co.ke/planner/login/";
const plannerSignup = "https://tvetschoolms.co.ke/planner/signup/";

export default function PlannerPage() {
  return (
    <>
      <ProductHeader
        transparent
        nav={[
          { label: "Home", href: "/" },
          { label: "Plan History", href: "/planner/myplans" },
        ]}
        actions={[
          {
            label: "Log In",
            href: plannerLogin,
            variant: "outline-pink",
            external: true,
            icon: "login",
          },
          {
            label: "Sign Up",
            href: plannerSignup,
            variant: "purple",
            external: true,
            icon: "sparkles",
          },
        ]}
      />

      <div className="min-h-dvh bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)]">
        <div className="mx-auto max-w-[1400px] px-5 pt-10 pb-20">
          <div className="text-center" data-aos="fade-up">
            <span className="mt-12 mb-4 inline-flex items-center gap-1.5 rounded-[20px] bg-[#10b981]/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#059669]">
              <Sparkles className="h-3.5 w-3.5" /> Free Preview
            </span>
            <h1 className="text-brand-ink mb-3 text-[32px] leading-[1.3] font-extrabold sm:text-[35.2px] sm:leading-[45.76px]">
              Learning Plan <span className="text-brand-purple">Generator</span>
            </h1>
            <p className="mx-auto max-w-[600px] text-[16px] leading-[24px] text-[#6b7280] sm:text-[17.6px] sm:leading-[26.4px]">
              Generate a structured, professional learning plan for any course. Upload
              your curriculum and get a complete plan in seconds.
            </p>
          </div>

          <div className="mt-10" data-aos="fade-up" style={{ transitionDelay: "100ms" }}>
            <PlannerForm />
          </div>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
