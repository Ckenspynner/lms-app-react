import type { Metadata } from "next";
import {
  Download,
  Eye,
  FileImage,
  FolderSync,
  KeyRound,
  MessageSquare,
} from "lucide-react";

import { SeoPage } from "@/components/marketing/seo-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Student E-Portfolio & ePOE System",
  description:
    "Automatically compile coursework, grades, feedback and practical evidence into secure, web-accessible Portfolios of Evidence for CDACC verification.",
  path: "/student-eportfolio-system",
});

export default function StudentEportfolioPage() {
  return (
    <SeoPage
      heroTitle={
        <>
          Auto-Generated <span className="text-brand-pink">Student E-Portfolio</span>{" "}
          &amp; ePOE System
        </>
      }
      heroDescription="Eliminate paper folders. Automatically compile student coursework, grades, feedback sheets, and verified practical photos into dynamic, web-accessible Portfolios of Evidence (PoEs)."
      heroImage="/brand/feature/feature-15-v6.png"
      heroImageAlt="E-Portfolio preview"
      heroCta={{ label: "Try Portfolio Builder", href: "/try-portfolio" }}
      introEyebrow="ePOE Compliance"
      introTitle="Transition from Paper Portfolios to Secure Digital Evidence Folders"
      introParagraphs={[
        "Trainees under competency-based education are required to compile extensive physical folders containing task results, photographs of practical projects, exam scripts, and feedback reports. Organizing and auditing hundreds of paper files causes major headaches during external CDACC verifications.",
        <>
          TvetSchooLMS digitalizes this workflow. As trainees complete assignments,
          perform practical tests, and receive instructor feedback, our platform compiles
          these records into an integrated{" "}
          <strong>electronic Portfolio of Evidence (ePOE)</strong>. External evaluators
          receive custom dashboard credentials to audit records online, ensuring complete
          accountability.
        </>,
      ]}
      introCta={{ label: "Consult a Portfolio Specialist", href: "/quote-request" }}
      introImage="/brand/feature/feature-15-v6.png"
      introImageAlt="Trainee ePOE portal"
      featuresTitle="Built for Trainees and Assessors"
      featuresDescription="See how TvetSchooLMS automates and secures the digital portfolio evaluation lifecycle."
      features={[
        {
          icon: FolderSync,
          title: "Auto-Compilation",
          body: "No manual folders. Student submissions and verified grading benchmarks compile automatically into public-facing portfolios.",
        },
        {
          icon: Download,
          title: "PDF CV Exports",
          body: "Trainees can export their e-portfolios as professional, formatted resumes showcasing practical skills and certifications.",
        },
        {
          icon: KeyRound,
          title: "Isolated Verifier Access",
          body: "Grant external assessors and verifiers temporary access codes to audit student rubrics, files, and project photos.",
        },
        {
          icon: MessageSquare,
          title: "Instructor Review Cycle",
          body: "Instructors can submit grading feedback, mark competencies, and request corrections directly inside the trainee portfolio logs.",
        },
        {
          icon: FileImage,
          title: "Media Uploads & Proofs",
          body: "Trainees can attach photographs, videos of practical work, and blueprint diagrams directly into their PoE checklists.",
        },
        {
          icon: Eye,
          title: "Visibility Settings",
          body: "Trainees control which sections are public (e.g. for potential recruiters) or kept private for internal grading review cycles.",
        },
      ]}
      faqDescription="Everything you need to know about setting up a Student E-Portfolio portal."
      faqs={[
        {
          question: "Does the e-portfolio update automatically?",
          answer:
            "Yes! As trainers complete competency evaluations and score student tasks, these records automatically flow into the trainee's digital portfolio folder.",
        },
        {
          question: "Can we use this for employment placement tracking?",
          answer:
            "Yes, trainees can share their unique portfolio web address with prospective employers, showcasing their competence level in specific occupational standards.",
        },
      ]}
      ctaTitle="Simplify Your Portfolio Auditing"
      ctaDescription="Deploy digital ePOEs, track student skill proofs, and pass CDACC verification cycles with ease."
      ctaPrimary={{ label: "Start Free Trial", href: "/signup" }}
      ctaSecondary={{
        label: "Talk to a Portfolio verifier",
        href: "/contact",
      }}
    />
  );
}
