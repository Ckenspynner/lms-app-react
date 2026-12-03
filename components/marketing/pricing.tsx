import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 border-b border-[#f3f4f6] py-3 text-[15px] last:border-b-0">
      <Check className="h-4 w-4 shrink-0 text-[#10b981]" />
      {children}
    </li>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden py-20">
      <Image
        src="/brand/bg/bg-3.png"
        alt=""
        width={1187}
        height={1843}
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 z-0 w-[1187px] max-w-none"
      />
      <Image
        src="/brand/bg/bg-4.png"
        alt=""
        width={1109}
        height={1310}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-0 w-[1109px] max-w-none"
      />
      <div className="container-page relative z-10">
        <div className="mx-auto max-w-[600px] text-center" data-aos="fade-up">
          <span className="eyebrow text-brand-pink">Pricing Plans</span>
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="mt-2 text-[16px] text-[#6b7280]">
            Start free, scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div
            className="pricing-card"
            data-aos="fade-up"
            style={{ transitionDelay: "80ms" }}
          >
            <h4 className="text-[24px] font-bold">Free</h4>
            <div className="mt-5">
              <span className="text-brand-purple text-[48px] leading-none font-bold">
                Ksh 0
              </span>
              <span className="text-[16px] text-[#6b7280]">/month</span>
            </div>
            <ul className="mt-6">
              <Feature>50 Students</Feature>
              <Feature>5 Instructors</Feature>
              <Feature>10 Courses</Feature>
              <Feature>Limited Storage</Feature>
              <Feature>Basic Operations</Feature>
              <Feature>E-Portfolio</Feature>
            </ul>
            <Link href="/signup" className="btn-outline-purple mt-7 h-[48px] w-full">
              Get Started Free
            </Link>
          </div>

          <div
            className="pricing-card pricing-card-featured"
            data-aos="fade-up"
            style={{ transitionDelay: "160ms" }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-[24px] font-bold">Custom Plan</h4>
                <p className="mt-1 text-[15px] text-[#6b7280]">
                  Tailored to your institution&apos;s needs
                </p>
              </div>
              <span className="text-brand-pink text-[20px] font-bold">Get a Quote</span>
            </div>

            <hr className="my-5 border-[#f0f0f0]" />

            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <h6 className="text-[16px] font-bold">Core Features</h6>
                <ul className="mt-2">
                  <Feature>Unlimited Students</Feature>
                  <Feature>Unlimited Trainers</Feature>
                  <Feature>Unlimited Courses</Feature>
                  <Feature>Custom Storage</Feature>
                  <Feature>Custom Branding</Feature>
                </ul>
              </div>
              <div>
                <h6 className="text-[16px] font-bold">Learning Tools</h6>
                <ul className="mt-2">
                  <Feature>Auto Learning Plans</Feature>
                  <Feature>Online Exams</Feature>
                  <Feature>Quizzes &amp; Assessments</Feature>
                  <Feature>Progress Tracking</Feature>
                  <Feature>E-Portfolio</Feature>
                </ul>
              </div>
              <div>
                <h6 className="text-[16px] font-bold">Management</h6>
                <ul className="mt-2">
                  <Feature>Role-Based Access</Feature>
                  <Feature>Cohort Management</Feature>
                  <Feature>Department Heads</Feature>
                  <Feature>Advanced Analytics</Feature>
                  <Feature>Priority Support</Feature>
                </ul>
              </div>
            </div>

            <hr className="my-5 border-[#f0f0f0]" />

            <div className="text-center">
              <Link href="/quote-request" className="btn-pink h-[48px] px-7">
                Contact Sales for Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
