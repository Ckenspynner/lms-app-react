import type { Metadata } from "next";
import { BarChart3, Clock3, EyeOff, FileDown, ListChecks, Shuffle } from "lucide-react";

import { SeoPage } from "@/components/marketing/seo-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Online Examination System for Colleges | Secure CBT Exams",
  description:
    "Secure online examination software with timed tests, cheating logs, shuffled question banks, instant grading and printable papers.",
  path: "/online-examination-system",
});

export default function OnlineExaminationPage() {
  return (
    <SeoPage
      heroTitle={
        <>
          Secure, Fast{" "}
          <span className="text-brand-pink">Online Examination Software</span> for
          Colleges
        </>
      }
      heroDescription="Administer timed examinations online with confidence. Featuring automated grading, cheating logging, random question banks, and custom grading scales tailored to technical institutions."
      heroImage="/brand/hero/hero-2.png"
      heroImageAlt="Online exam software preview"
      heroCta={{ label: "Start Free Trial", href: "/signup" }}
      introEyebrow="Computer Based Testing"
      introTitle="Transitioning to Secure Digital Assessments and Quizzes"
      introParagraphs={[
        "Conducting physical exams requires substantial resource expenditures on paper, printing, sorting, and manual scoring. Furthermore, manual grading limits the turnaround time for student performance feedback, slowing down curriculum adjustments.",
        "The online exam module of TvetSchooLMS gives instructors a comprehensive tool to create randomized test pools, schedule exam windows, restrict access to class registries, and monitor testing sessions. Students log in via a dedicated, simplified interface designed to run on low-bandwidth setups, while trainers get instant grade logs and statistics.",
      ]}
      introCta={{ label: "Schedule a Demo Call", href: "/quote-request" }}
      introImage="/brand/feature/feature-16.png"
      introImageAlt="Trainer assessment portal"
      featuresTitle="Features of the CBT Exam Portal"
      featuresDescription="Discover how our online examination suite protects testing integrity while automating scoresheet exports."
      features={[
        {
          icon: Clock3,
          title: "Timed Test Sheets",
          body: "Configure dynamic time limits per assessment. Tests auto-submit immediately when the timer expires to enforce deadlines.",
        },
        {
          icon: EyeOff,
          title: "Cheating Protection Log",
          body: "Detect tab switching, blur events, and window minimizations. Log violations automatically to trainer reports.",
        },
        {
          icon: ListChecks,
          title: "Instant Scoring",
          body: "Automate grading for multiple-choice and short-answer questions. Enable immediate feedback or hold release of results.",
        },
        {
          icon: Shuffle,
          title: "Shuffled Question Banks",
          body: "Ensure assessment integrity by shuffling question orders and answer combinations for every student attempt.",
        },
        {
          icon: BarChart3,
          title: "Grade Distribution Analytics",
          body: "Analyze class performance statistics with detailed charts showing averages, passing ratios, and point trends.",
        },
        {
          icon: FileDown,
          title: "Printable Question Sheets",
          body: "Export clean, structured PDF copies of question papers and matching marking keys for offline examination halls.",
        },
      ]}
      faqDescription="Understanding online testing parameters and security features."
      faqs={[
        {
          question: "What happens if a student loses internet connection during a test?",
          answer:
            "Our system records and saves answers locally in the background. If a network disruption occurs, the student can resume from their last saved point once the connection is restored, provided the overall timer has not expired.",
        },
        {
          question: "Can we limit the number of test attempts per student?",
          answer:
            "Yes. Trainers can set maximum attempt parameters (e.g. 1 attempt for exams, unlimited attempts for practice reviews) directly inside the quiz configuration dashboard.",
        },
      ]}
      ctaTitle="Automate Your Examination Grids"
      ctaDescription="Deploy secure CBT exams, track grade spreadsheets, and cut administrative printing costs."
      ctaPrimary={{ label: "Start Free Trial", href: "/signup" }}
      ctaSecondary={{ label: "Consult an Exam Officer", href: "/contact" }}
    />
  );
}
