import type { Metadata } from "next";
import {
  Briefcase,
  ClipboardList,
  GraduationCap,
  MapPin,
  Server,
  Smartphone,
} from "lucide-react";

import { SeoPage } from "@/components/marketing/seo-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "TVET LMS Kenya | CBET Learning Management System",
  description:
    "The standard-compliant TVET LMS for Kenyan technical colleges. Deploy a secure, white-labelled virtual school aligned with TVETA and CBET standards.",
  path: "/tvet-lms-kenya",
});

export default function TvetLmsKenyaPage() {
  return (
    <SeoPage
      heroTitle={
        <>
          The Standard-Compliant{" "}
          <span className="text-brand-pink">Learning Management System</span> for Kenyan
          Technical Colleges
        </>
      }
      heroDescription="Deploy a secure, white-labeled virtual school environment. Aligned with TVETA regulations and CBET standards to streamline course delivery, attendance tracking, and modular exams."
      heroImage="/brand/hero/hero-2.png"
      heroImageAlt="TVET LMS Kenya preview"
      heroCta={{ label: "Start Free Trial", href: "/signup" }}
      introEyebrow="Bridging the Tech Gap"
      introTitle="Why Kenyan Technical Institutions Need a Dedicated TVET LMS"
      introParagraphs={[
        "Technical training is practical, modular, and performance-based. Standard academic learning management systems like Moodle are built for university degree routes and fail to capture the structured competence units and occupational standard tracking required by Kenyan TVETs.",
        "TvetSchooLMS is custom-engineered to solve this challenge. By separating institutions into secure, dedicated subdomains and schemas, colleges can manage departments, run competency assessments, compile portfolios of evidence (PoEs), and streamline academic administration.",
      ]}
      introCta={{ label: "Request Custom Quote", href: "/quote-request" }}
      introImage="/brand/feature/lms-collage.jpg"
      introImageAlt="Colleges management system"
      featuresTitle="Engineered for Vocational Excellence"
      featuresDescription="Explore the features designed to digitalize your technical college operations and ease administrative burden."
      features={[
        {
          icon: Server,
          title: "Secure Subdomains",
          body: "Deploy your portal on an isolated database and custom subdomain (e.g. polytechnic.tvetschoolms.co.ke) for total data segregation.",
        },
        {
          icon: GraduationCap,
          title: "CBET & CDACC Support",
          body: "Map courses to specific unit codes, learning outcomes, and performance criteria weightings aligned with national curriculum guidelines.",
        },
        {
          icon: Smartphone,
          title: "Mobile Responsive Portals",
          body: "Trainees and instructors can access learning plans, submit course evidence, and log attendance from any phone or tablet device.",
        },
        {
          icon: ClipboardList,
          title: "Faculty & Role Controls",
          body: "Configure access rights for Superadmins, Department Heads, Trainers/Instructors, Registrar staff, and Student portals.",
        },
        {
          icon: MapPin,
          title: "GPS-Enabled Attendance",
          body: "Ensure transparency and physical class verification using geofenced coordinates for student sign-in logs.",
        },
        {
          icon: Briefcase,
          title: "E-Portfolio of Evidence",
          body: "Compile trainees' coursework, assignments, and test assessments automatically into dynamic, downloadable student resumes.",
        },
      ]}
      faqDescription="Everything you need to know about setting up a TVET LMS in Kenya."
      faqs={[
        {
          question: "How long does it take to launch our college portal?",
          answer:
            "You can register and launch your fully functional tenant subdomain in under 5 minutes. From there, you can brand the portal with your colors and logo, and begin enrolling students.",
        },
        {
          question: "Do you support custom domains (e.g. lms.yourcollege.ac.ke)?",
          answer:
            "Yes! For custom configurations and Enterprise subscriptions, we can point your dedicated LMS tenant to a custom domain of your choice with SSL security setup included.",
        },
        {
          question: "Is student data secure and private?",
          answer:
            "Absolutely. We utilize isolated database schema structures for each organization. This guarantees that no other institution can access or view your student registries, assessments, or grades.",
        },
      ]}
      ctaTitle="Ready to Modernize Your TVET Institution?"
      ctaDescription="Join dozens of training centers in Kenya automating syllabus tracking, exams, and student progress logs."
      ctaPrimary={{ label: "Start 14-Day Free Trial", href: "/signup" }}
      ctaSecondary={{ label: "Talk to an Expert", href: "/contact" }}
    />
  );
}
