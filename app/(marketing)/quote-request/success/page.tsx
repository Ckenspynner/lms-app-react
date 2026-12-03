import { ArrowLeft, Info, Mail } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: { absolute: "Quote Request Received | TvetSchoolLMS" },
  description: "Your enterprise quote request has been received.",
};

export default async function QuoteRequestSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ institution?: string; email?: string }>;
}) {
  const { institution, email } = await searchParams;

  const steps = [
    "Our team reviews your specific needs",
    "We prepare a customized quote",
    "You receive a personalized demo",
    "Get started with dedicated onboarding",
  ];

  return (
    <section className="bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[140px] pb-20">
      <div className="container-page">
        <div className="mx-auto max-w-[720px] rounded-[16px] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-10">
          <div className="text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[linear-gradient(135deg,#10B981_0%,#34D399_100%)] text-white">
              <svg
                viewBox="0 0 24 24"
                className="h-9 w-9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m5 13 4 4L19 7" />
              </svg>
            </span>
            <h1 className="text-brand-ink mt-5 text-[30px] font-bold">
              Quote Request Received!
            </h1>
            <p className="mt-3 text-[16px] text-[#6b7280]">
              Thank you
              {institution ? (
                <>
                  , <strong>{institution}</strong>
                </>
              ) : null}
              ! We&apos;ve received your enterprise quote request.
            </p>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-[8px] bg-[#cff4fc] px-4 py-3 text-[15px] text-[#055160]">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Our sales team will contact you at <strong>{email || "your email"}</strong>{" "}
              within <strong>24 hours</strong>.
            </p>
          </div>

          <div className="mt-6 text-left">
            <h6 className="text-brand-ink text-[16px] font-semibold">
              What happens next?
            </h6>
            <ul className="mt-3 space-y-3">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-3 text-[15px] text-[#4f4f4f]"
                >
                  <span className="bg-brand-pink/10 text-brand-pink flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
            <Link href="/" className="btn-purple h-[46px] px-6 text-[15px]">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
            <Link href="/signup" className="btn-outline-purple h-[46px] px-6 text-[15px]">
              Start Free Trial
            </Link>
          </div>

          <div className="mt-7 border-t border-[#dee2e6] pt-6 text-center">
            <p className="flex items-center justify-center gap-1.5 text-[14px] text-[#6b7280]">
              <Mail className="h-4 w-4" /> Questions? Email us at{" "}
              <a
                href="mailto:info@tvetschoolms.co.ke"
                className="text-brand-pink font-semibold"
              >
                info@tvetschoolms.co.ke
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
