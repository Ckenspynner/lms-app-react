import type { Metadata } from "next";

import { ContactForm } from "@/components/marketing/contact-form";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact the TvetSchooLms team for sales, support or a personalised platform demo.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[120px] pb-20">
      <div className="container-page">
        <div className="mx-auto max-w-[856px]">
          <div className="text-center" data-aos="fade-up">
            <span className="eyebrow text-brand-pink">Get in Touch</span>
            <h2 className="text-brand-ink mb-4 text-[36px] leading-[46.8px] font-bold">
              How can we help you?
            </h2>
            <p className="text-[15px] leading-[22.5px] text-[#677788]">
              Have a question or need support? Fill out the form below and we&apos;ll get
              back to you as soon as possible.
            </p>
          </div>

          <div
            className="mt-12 rounded-[16px] border border-[#f0f0f0] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-12"
            data-aos="fade-up"
            style={{ transitionDelay: "100ms" }}
          >
            <ContactForm />
          </div>

          <div className="mt-12 text-center text-[15px] leading-[22.5px] text-[#6b7280]">
            <p>
              Prefer to email us directly?{" "}
              <a
                href="mailto:info@tvetschoolms.co.ke"
                className="text-brand-pink font-bold"
              >
                info@tvetschoolms.co.ke
              </a>
            </p>
            <p className="mt-4">
              Or call/WhatsApp us at:{" "}
              <a href="tel:+254702407935" className="text-brand-pink font-bold">
                +254702407935
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
