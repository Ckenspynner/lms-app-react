import type { Metadata } from "next";
import {
  CalendarDays,
  FileText,
  ListTree,
  MessagesSquare,
  PenLine,
  Store,
} from "lucide-react";

import { SeoPage } from "@/components/marketing/seo-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "AI Learning Plan Generator & Syllabus Builder",
  description:
    "Generate compliant vocational learning plans, session plans and records of work from occupational standards in seconds.",
  path: "/ai-learning-plan-generator",
});

export default function AiLearningPlanGeneratorPage() {
  return (
    <SeoPage
      heroTitle={
        <>
          AI-Powered <span className="text-brand-pink">Learning Plan Generator</span> &
          Syllabus Builder
        </>
      }
      heroDescription="Save hours of manual syllabus formatting. Paste your course occupational standards and let our advanced AI generate comprehensive session plans, learning activities, and record of work files."
      heroImage="/brand/feature/feature-15-v4.png"
      heroImageAlt="AI lesson planner preview"
      heroCta={{ label: "Try Learning Plan Generator", href: "/try-planner" }}
      introEyebrow="Lesson Planning Re-imagined"
      introTitle="Generate Compliant Vocational Lesson Plans in Under 60 Seconds"
      introParagraphs={[
        "TVET trainers spend up to 10 hours per week drafting syllabus schedules, planning weekly sessions, structuring learning activities, and preparing grading weight tables. This administrative work limits the hours available for practical instruction.",
        "Our AI syllabus tool streamlines this workflow. Instructors simply paste standard curriculum modules or outline files. The AI analyzes categories, weeks, and hours, returning a professional timetable complete with trainer tasks, student assignments, recommended resources, and reflection boxes matching national education layouts.",
      ]}
      introCta={{ label: "Consult a Planning Expert", href: "/quote-request" }}
      introImage="/brand/feature/feature-15-v4.png"
      introImageAlt="AI syllabus builder"
      featuresTitle="A Comprehensive Lesson Planning Toolkit"
      featuresDescription="Explore the sub-tools designed to automate the administrative side of technical course design."
      features={[
        {
          icon: CalendarDays,
          title: "AI Learning Plans",
          body: "Generate clean, detailed weekly schedules mapping topic titles to specific performance criteria benchmarks.",
        },
        {
          icon: ListTree,
          title: "Session Plan Breakdown",
          body: "Create detailed lesson steps listing timelines, teacher actions, learner tasks, and safety requirements.",
        },
        {
          icon: PenLine,
          title: "Record of Work Generator",
          body: "Auto-populate weekly record-of-work tables with trainer activities, student tasks, and smart summaries.",
        },
        {
          icon: FileText,
          title: "Word DOCX Exports",
          body: "Download all generated schedules as editable Microsoft Word files, allowing manual tweaks and sharing.",
        },
        {
          icon: Store,
          title: "Marketplace Sharing",
          body: "Publish your completed learning plans to our educational marketplace to share templates with other trainers.",
        },
        {
          icon: MessagesSquare,
          title: "AI Question generation",
          body: "Generate matching assessment questions and answer keys tied to each generated week's learning metrics.",
        },
      ]}
      faqDescription="Understanding AI syllabus planning parameters."
      faqs={[
        {
          question: "Do we need an account to try the generator?",
          answer:
            "No! You can preview learning plan generation for free directly on our Try Planner page without registering. An account is only required to save and unlock exports.",
        },
        {
          question: "Can we upload scanned syllabus documents?",
          answer:
            "Yes, you can copy and paste the text from your occupational standards or syllabus documents directly into our generator text box, and the AI will analyze it accurately.",
        },
      ]}
      ctaTitle="Adopt AI Lesson Planning Now"
      ctaDescription="Automate syllabus design, generate record of work summaries, and download editable files in seconds."
      ctaPrimary={{ label: "Generate Learning Plan", href: "/try-planner" }}
      ctaSecondary={{
        label: "Talk to a Trainer Support agent",
        href: "/contact",
      }}
    />
  );
}
