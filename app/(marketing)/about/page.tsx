import {
  BriefcaseBusiness,
  ClipboardList,
  Globe2,
  Palette,
  Sparkles,
  UsersRound,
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
    <section className="bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[140px] pb-16">
      <div className="container-page">
        <div
          className="mx-auto max-w-[1100px] rounded-[20px] border border-[#f0f0f0] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-12"
          data-aos="fade-up"
        >
          <div className="text-center">
            <h1 className="text-brand-ink text-[42px] font-bold">About TvetSchooLms</h1>
            <p className="text-brand-pink mt-2 text-[18px]">
              AI-Powered Learning Management for Technical &amp; Vocational Education
            </p>
            <hr className="mx-auto mt-6 max-w-[860px] border-[#e9ecef]" />
          </div>

          <div className="mt-8 space-y-6 text-[16px] leading-[1.8] text-[#4f4f4f]">
            <p>
              <strong>TvetSchooLms</strong> is a state-of-the-art multi-tenant
              Software-as-a-Service (SaaS) platform built specifically to support TVET
              institutions, vocational training centers, polytechnics, and schools. We
              provide all the tools needed to launch a customized, branded, and fully
              white-labeled virtual school environment in just a few clicks.
            </p>

            <div>
              <h3 className="text-[24px] font-bold">Our Mission</h3>
              <p className="mt-2">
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
              <h3 className="text-[24px] font-bold">What Makes Us Unique?</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {features.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="rounded-[14px] border border-[#e9ecef] bg-white p-5"
                    data-aos="fade-up"
                    style={{ transitionDelay: `${(index % 2) * 80}ms` }}
                  >
                    <feature.icon className="text-brand-pink h-7 w-7" />
                    <h5 className="mt-3 text-[17px] font-bold">{feature.title}</h5>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#6b7280]">
                      {feature.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[24px] font-bold">Data Segregation &amp; Security</h3>
              <p className="mt-2">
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
            <Link href="/signup" className="btn-pink mt-4 h-[48px] px-7">
              Start Your 14-Day Free Trial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
