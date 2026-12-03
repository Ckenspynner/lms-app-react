import { BriefcaseBusiness, WandSparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function LmsFeatureCta() {
  return (
    <section className="bg-white py-20">
      <div className="container-page text-center">
        <div className="mx-auto max-w-[1076px]" data-aos="fade-up">
          <span className="eyebrow text-brand-pink font-medium">Admin &amp; Faculty</span>
          <h2 className="section-title mb-6">Powerful Learning Management System</h2>

          <div className="mb-12" data-aos="zoom-in" style={{ transitionDelay: "100ms" }}>
            <Image
              src="/brand/feature/lms-collage.jpg"
              alt="LMS dashboards"
              width={1024}
              height={641}
              className="h-auto w-full rounded-[12px]"
            />
          </div>

          <p className="mx-auto mb-12 max-w-[800px] text-[20px] leading-[30px] text-[#6b7280]">
            A full-featured LMS for institutions to manage students, track progress, and
            deliver high-quality digital learning across all departments.
          </p>

          <Link
            href="/#pricing"
            className="btn-pink h-[46px] rounded-[24px] px-12 text-[15px]"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PortfolioCta() {
  return (
    <section className="bg-[#f8f9fa] py-12">
      <div className="container-page grid items-center gap-6 lg:grid-cols-2">
        <div
          className="order-1 text-center lg:order-2 lg:pl-9 lg:text-left"
          data-aos="fade-right"
        >
          <span className="eyebrow text-brand-purple font-medium">
            Showcase Your Skills
          </span>
          <h2 className="text-brand-ink mt-1 mb-4 text-[36px] leading-[1.3] font-bold">
            Build Your Professional E-Portfolio
          </h2>
          <p className="mb-6 text-[18px] leading-[27px] text-[#6b7280]">
            Automatically generate a stunning portfolio from your coursework and
            achievements. Perfect for students and trainers.
          </p>
          <Link
            href="/try-portfolio"
            className="btn-purple h-[46px] rounded-[24px] px-6 text-[15px]"
          >
            <BriefcaseBusiness className="h-4 w-4" />
            Try E-Portfolio Generator
          </Link>
        </div>

        <div className="order-2 lg:order-1" data-aos="fade-left">
          <Image
            src="/brand/feature/feature-15-v6.png"
            alt="Portfolio preview"
            width={1467}
            height={944}
            className="h-auto w-full rounded-[20px]"
          />
        </div>
      </div>
    </section>
  );
}

export function PlannerCta() {
  return (
    <section className="overflow-hidden bg-white py-12">
      <div className="container-page grid items-center gap-6 lg:grid-cols-2">
        <div className="text-center lg:pr-9 lg:text-left" data-aos="fade-right">
          <span className="eyebrow text-brand-pink font-medium">Free Tool</span>
          <h2 className="text-brand-ink mt-1 mb-4 text-[36px] leading-[1.3] font-bold">
            Try Our Learning Plan Generator
          </h2>
          <p className="mb-6 text-[18px] leading-[27px] text-[#6b7280]">
            Upload your curriculum and generate a structured, professional learning plan
            in seconds. No signup required to preview.
          </p>
          <Link
            href="/try-planner"
            className="btn-pink h-[46px] rounded-[24px] px-6 text-[15px]"
          >
            <WandSparkles className="h-4 w-4" />
            Try Learning Plan Generator
          </Link>
        </div>

        <div data-aos="fade-left">
          <Image
            src="/brand/feature/feature-15-v4.png"
            alt="Planner preview"
            width={1332}
            height={904}
            className="h-auto w-full rounded-[20px]"
          />
        </div>
      </div>
    </section>
  );
}
