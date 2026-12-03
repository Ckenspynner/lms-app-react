import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  GraduationCap,
  Laptop,
  Palette,
  ShieldCheck,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Course Management",
    body: "Create engaging courses with videos, PDFs, quizzes & more through our intuitive builder.",
    href: "/tvet-lms-kenya",
    icon: BookOpen,
  },
  {
    title: "Student Tracking",
    body: "Monitor progress, grades, and engagement in real-time with detailed student profiles.",
    href: "/student-eportfolio-system",
    icon: TrendingUp,
  },
  {
    title: "Cohort Management",
    body: "Organize students into departments, sections & classes for structured learning paths.",
    href: "/cbet-learning-management-system",
    icon: UsersRound,
  },
  {
    title: "Custom Branding",
    body: "Your logo, colors & domain - fully white-labeled to match your institution's identity.",
    href: "/quote-request",
    icon: Palette,
  },
  {
    title: "Analytics & Reports",
    body: "Gain actionable insights into course performance & student activity with powerful reporting.",
    href: "/online-examination-system",
    icon: BarChart3,
  },
  {
    title: "Auto Learning Plans",
    body: "Automatically generate learning plans from Occupational Standards & Curriculum.",
    href: "/ai-learning-plan-generator",
    icon: GraduationCap,
  },
  {
    title: "Online Exams",
    body: "Conduct secure exams with automatic grading, instant results & detailed analytics.",
    href: "/online-examination-system",
    icon: Laptop,
  },
  {
    title: "E-Portfolio",
    body: "Auto-generated portfolios showcasing student coursework, projects & achievements.",
    href: "/student-eportfolio-system",
    icon: Briefcase,
  },
  {
    title: "Role-Based Access",
    body: "Dedicated dashboards for Admin, Department Heads, Trainers & Students.",
    href: "/tvet-lms-kenya",
    icon: ShieldCheck,
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-20">
      <div className="container-page">
        <div className="text-center lg:text-left" data-aos="fade-up">
          <span className="eyebrow text-brand-pink">Why Choose Us</span>
          <h2 className="section-title">Everything You Need</h2>
        </div>

        <div className="mt-[64px] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group block"
              data-aos="fade-up"
              style={{ transitionDelay: `${(index % 3) * 90}ms` }}
            >
              <div className="leaf-card">
                <span className="leaf-card-icon">
                  <feature.icon className="h-8 w-8" />
                </span>
                <h5 className="text-brand-ink text-[20px] leading-snug font-bold">
                  {feature.title}
                </h5>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#6b7280]">
                  {feature.body}
                </p>
                <span className="text-brand-pink mt-5 inline-flex items-center gap-2 text-[14px] font-semibold">
                  Learn More{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
