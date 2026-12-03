import { BriefcaseBusiness, WandSparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function LmsFeatureCta() {
  return (
    <section className="bg-white py-20">
      <div className="container-page text-center">
        <div data-aos="fade-up">
          <span className="eyebrow text-brand-pink">Admin &amp; Faculty</span>
          <h2 className="section-title">Powerful Learning Management System</h2>
        </div>

        <div
          className="mx-auto mt-8 max-w-[1000px]"
          data-aos="zoom-in"
          style={{ transitionDelay: "100ms" }}
        >
          <Image
            src="/brand/feature/lms-collage.jpg"
            alt="LMS dashboards"
            width={1024}
            height={641}
            className="h-auto w-full rounded-[12px]"
          />
        </div>

        <p
          className="mx-auto mt-8 max-w-[800px] text-[20px] leading-[1.6] text-[#6b7280]"
          data-aos="fade-up"
          style={{ transitionDelay: "150ms" }}
        >
          A full-featured LMS for institutions to manage students, track progress, and
          deliver high-quality digital learning across all departments.
        </p>

        <Link
          href="/#pricing"
          className="btn-pink mt-8 h-[48px] px-7"
          data-aos="fade-up"
          style={{ transitionDelay: "200ms" }}
        >
          Get Started Now
        </Link>
      </div>
    </section>
  );
}

export function PortfolioCta() {
  return (
    <section className="bg-[#f8f9fa] py-12">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div
          className="order-1 text-center lg:order-2 lg:text-left"
          data-aos="fade-right"
        >
          <span className="eyebrow text-brand-purple">Showcase Your Skills</span>
          <h2 className="text-brand-ink mt-1 text-[34px] leading-[1.25] font-bold">
            Build Your Professional E-Portfolio
          </h2>
          <p className="mt-4 text-[18px] leading-[1.6] text-[#6b7280]">
            Automatically generate a stunning portfolio from your coursework and
            achievements. Perfect for students and trainers.
          </p>
          <Link href="/try-portfolio" className="btn-purple mt-6 h-[48px] px-7">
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
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="text-center lg:text-left" data-aos="fade-right">
          <span className="eyebrow text-brand-pink">Free Tool</span>
          <h2 className="text-brand-ink mt-1 text-[34px] leading-[1.25] font-bold">
            Try Our Learning Plan Generator
          </h2>
          <p className="mt-4 text-[18px] leading-[1.6] text-[#6b7280]">
            Upload your curriculum and generate a structured, professional learning plan
            in seconds. No signup required to preview.
          </p>
          <Link href="/try-planner" className="btn-pink mt-6 h-[48px] px-7">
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
