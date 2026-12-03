import type { Metadata } from "next";
import {
  BadgeCheck,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  FolderCheck,
  ShieldCheck,
} from "lucide-react";

import { SeoPage } from "@/components/marketing/seo-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "CBET Learning Management System | Competency Based Education",
  description:
    "Complete CBET management software for TVET institutions. Grade against Performance Criteria weightings and generate CDACC-ready portfolios of evidence.",
  path: "/cbet-learning-management-system",
});

export default function CbetLmsPage() {
  return (
    <SeoPage
      heroTitle={
        <>
          Complete <span className="text-brand-pink">Competency Based Education</span>{" "}
          (CBET) Management Software
        </>
      }
      heroDescription="Align training with technical competencies. Grade student activities against precise Performance Criteria (PC) weighting sheets and auto-generate compliance portfolios in seconds."
      heroImage="/brand/hero/hero-2.png"
      heroImageAlt="CBET software preview"
      heroCta={{ label: "Start Free Trial", href: "/signup" }}
      introEyebrow="The CBET Revolution"
      introTitle="Why Traditional Grading Systems Fail in CBET Curriculums"
      introParagraphs={[
        "Traditional education awards percentages (0-100%) based on memory examinations. CBET requires a shift. Trainers must confirm whether a student has mastered a specific competence unit. Evaluating students based on performance checklists and critical aspect portfolios is an administrative challenge without dedicated tools.",
        "TvetSchooLMS includes a proprietary CBET assessment builder. Our platform dynamically links assignments and practical tests with occupational standard categories. Grading outputs are calculated as either Competent (C) or Not Yet Competent (NYC) alongside precise PC weighting configurations to ease CDACC compliance and audit tasks.",
      ]}
      introCta={{ label: "Get CBET Audit Support", href: "/quote-request" }}
      introImage="/brand/feature/feature-15-v4.png"
      introImageAlt="CBET grading platform"
      featuresTitle="Engineered for CBET Standards"
      featuresDescription="Explore features designed specifically for the modular competency evaluation cycles of vocational institutions."
      features={[
        {
          icon: FileSpreadsheet,
          title: "PC Weighting Sheets",
          body: "Import or configure performance criteria factors (theory vs. practical ratios) dynamically based on TVET level guidelines.",
        },
        {
          icon: FolderCheck,
          title: "Portfolios of Evidence (PoEs)",
          body: "Generate digital, assessment-ready trainee portfolios summarizing tasks, trainer checklists, and grading comments.",
        },
        {
          icon: BadgeCheck,
          title: "C & NYC Classifiers",
          body: "Automatically record competency outcomes at the unit level, replacing traditional grades with modular competence metrics.",
        },
        {
          icon: ClipboardCheck,
          title: "Assessment Matrices",
          body: "Easily map tests to occupational units to verify that every curriculum section has corresponding assessment metrics.",
        },
        {
          icon: FileText,
          title: "Export-Ready Formats",
          body: "Save assessment summaries and session plans as standard PDF and Word doc structures matching CDACC requirements.",
        },
        {
          icon: ShieldCheck,
          title: "Internal Verifier Portals",
          body: "Give external assessors or internal department heads a dedicated dashboard to audit student marks and verify competency awards.",
        },
      ]}
      faqDescription="Understanding Competency Based Education Software parameters."
      faqs={[
        {
          question: "What are PC Weighting Sheets?",
          answer:
            "Performance Criteria (PC) weighting sheets assign specific weight multipliers to different curriculum elements depending on their criticality (e.g., theory vs. practical skill), in line with standard TVET certification frameworks.",
        },
        {
          question: "How does the system support external auditing?",
          answer:
            "Our platform generates standardized portfolios of evidence (PoEs) containing student submissions, trainer feedback, grades, and logs, making it simple for external assessors (e.g., CDACC verifiers) to review class parameters online.",
        },
      ]}
      ctaTitle="Adopt Standard CBET Software Today"
      ctaDescription="Simplify competence matrices, track practical assessments, and automate CDACC grading portfolios."
      ctaPrimary={{ label: "Start Free Trial", href: "/signup" }}
      ctaSecondary={{ label: "Talk to a CBET Expert", href: "/contact" }}
    />
  );
}
