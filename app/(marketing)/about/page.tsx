import {
  BriefcaseBusiness,
  ClipboardList,
  Globe2,
  Palette,
  Sparkles,
  UsersRound,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About TvetSchooLms",
  description:
    "AI-powered learning management for technical and vocational education, built for TVET institutions, polytechnics and training centres.",
  path: "/about",
});

const features = [
  {
    icon: Globe2,
    title: "White-Labeled Subdomains",
    body: "Every registered school gets a dedicated, secure custom subdomain (e.g. tvet.tvetschoolms.co.ke) backed by an independent database to isolate school resources and guarantee complete security.",
  },
  {
    icon: ClipboardList,
    title: "CBET & TVET Framework Alignment",
    body: "Unlike generic platforms, our system is built from the ground up to support competency-based training (CBET), structuring courses around national training standards, occupational units, and learning outcomes (e.g. CDACC).",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Planning & Creation",
    body: "Harness advanced AI models to automatically generate comprehensive learning plans, structured session plans, PC weightings, assessment tool developments, and weekly record-of-work remarks in seconds.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Student & Trainer E-Portfolios",
    body: "Showcase professional achievements and modular competencies using our built-in e-portfolio hub, which automatically compiles dynamic, shareable digital portfolios directly from coursework and teaching milestones.",
  },
  {
    icon: UsersRound,
    title: "Structured Role Controls",
    body: "Clear role segregation between Platform Superadmins, School Admins, Department Sub-admins, Instructors, and Students ensures clean permission mapping and private grading logs.",
  },
  {
    icon: Palette,
    title: "Seamless Institution Branding",
    body: "Tailor logos, accent colors, and layout themes effortlessly to deliver a highly customized and cohesive learning portal that matches your exact institutional identity with zero coding required.",
  },
];

export default function AboutPage() {
  return (
    <section className="bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[120px] pb-20">
      <div className="container-page">
        <div
          className="mx-auto mb-6 max-w-[1076px] rounded-[16px] border border-[#f0f0f0] bg-white/95 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-12"
          data-aos="fade-up"
        >
          <div className="text-center">
            <h1 className="text-[50px] leading-[65px] font-bold text-black">
              About TvetSchooLms
            </h1>
            <p className="text-brand-pink mt-2 text-[18px] leading-[27px]">
              AI-Powered Learning Management for Technical &amp; Vocational Education
            </p>
            <hr className="mt-6 border-[#e9ecef]" />
          </div>

          <div className="mt-[30px] text-[15px] leading-[25.5px] text-[#5d5d5d]">
            <p className="mb-6 text-black">
              <strong>TvetSchooLms</strong> is a state-of-the-art multi-tenant
              Software-as-a-Service (SaaS) platform built specifically to support TVET
              institutions, vocational training centers, polytechnics, and schools. We
              provide all the tools needed to launch a customized, branded, and fully
              white-labeled virtual school environment in just a few clicks.
            </p>

            <div>
              <h3 className="text-brand-purple mt-8 mb-4 text-[22px] leading-[28.6px] font-bold">
                Our Mission
              </h3>
              <p>
                Our mission is to democratize digital learning management for technical
                and vocational schools. Traditionally, LMS software is either too generic
                (lacking support for practical, hands-on, or modular TVET training
                frameworks) or prohibitively expensive for local vocational centers. We
                break these barriers by offering customizable subdomains, local payment
                integrations (like M-Pesa), and intelligent course planners aligned with
                national training frameworks at highly accessible local pricing tiers.
              </p>
            </div>

            <div>
              <h3 className="text-brand-purple mt-8 mb-4 text-[22px] leading-[28.6px] font-bold">
                What Makes Us Unique?
              </h3>
              <div className="mt-[39px] grid gap-x-6 gap-y-[82px] pb-[49px] md:grid-cols-2">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="min-h-[240px] rounded-[10px] border border-[#e9ecef] bg-white p-6"
                    data-aos="fade-up"
                    style={{ transitionDelay: `${(index % 2) * 80}ms` }}
                  >
                    <feature.icon className="text-brand-pink h-7 w-7" />
                    <h5 className="text-brand-purple mt-3 text-[17px] leading-[1.4] font-bold">
                      {feature.title}
                    </h5>
                    <p className="mt-2 max-w-[354px] text-[15px] leading-[22.5px] text-[#6b7280]">
                      {feature.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-brand-purple mt-8 mb-4 text-[22px] leading-[28.6px] font-bold">
                Data Segregation &amp; Security
              </h3>
              <p>
                As a multi-tenant platform, security is at the heart of our operations. We
                use schema-based database separation to guarantee that student records,
                instructor details, and grades of one school are completely isolated and
                invisible to another. Private assets, such as quiz papers and lesson
                documents, are protected by secure file systems requiring session
                authentication to prevent unauthorized leakage.
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-[#e7e7e7] pt-8 text-center">
            <h5 className="text-brand-purple text-[18px] font-bold">
              Ready to launch your own TVET portal?
            </h5>
            <Link
              href="/signup"
              className="btn-pink mt-4 h-[46px] rounded-[24px] px-4 text-[15px]"
            >
              <Zap className="h-4 w-4" />
              Start Your 14-Day Free Trial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
