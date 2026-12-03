import type { Metadata } from "next";

import { QuoteRequestForm } from "@/components/marketing/quote-request-form";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Request a Quote",
  description:
    "Tell us about your institution and we will create a custom LMS plan for your needs.",
  path: "/quote-request",
});

export default function QuoteRequestPage() {
  return (
    <section className="min-h-[calc(100vh-300px)] bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[120px] pb-20">
      <div className="container-page">
        <div className="mx-auto max-w-[856px]">
          <div className="mb-6 text-center" data-aos="fade-up">
            <h1 className="text-brand-ink text-[36px] leading-[46.8px] font-bold">
              Request a Quote
            </h1>
            <p className="mt-0 text-[15px] leading-[22.5px] text-[#677788]">
              Let us know about your needs and we&apos;ll create a custom plan for you.
            </p>
          </div>

          <QuoteRequestForm />
        </div>
      </div>
    </section>
  );
}
