"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How quickly can I set up my organization?",
    answer:
      "You can have your fully branded learning platform up and running in under 5 minutes! Simply create an account, choose your subdomain, and you're ready to start adding courses.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! All paid plans come with a 14-day free trial with full access to all features. No credit card required to start.",
  },
  {
    question: "Is my data secure and isolated?",
    answer:
      "Absolutely. Each organization gets its own isolated database schema. Your data is completely separate from other organizations and protected with enterprise-grade security.",
  },
  {
    question: "Can I use my own branding?",
    answer:
      "Yes! You can customize your platform with your own logo, colors, and subdomain. Your students will see your brand, not ours.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no cancellation fees. You'll continue to have access until the end of your billing period.",
  },
  {
    question: "How much time will I need to learn this platform?",
    answer:
      "Our platform is designed to be intuitive and user-friendly. Most educators get comfortable within minutes, and we provide comprehensive documentation and support to help you get started.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-[60px]">
      <div className="container-page">
        <div className="text-center" data-aos="fade-up">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="mt-2 text-[16px] text-[#6b7280]">
            Here are the most frequently asked questions about TvetSchooLms
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div
                key={faq.question}
                className="h-fit rounded-[14px] border border-[#f0f0f0] bg-white px-5 py-4 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
                data-aos="fade-up"
                style={{ transitionDelay: `${(index % 2) * 80}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-brand-ink text-[16px] font-semibold">
                    {faq.question}
                  </span>
                  <span className="text-brand-pink inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f8f9fa] transition-colors duration-300">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-[14px] leading-[1.7] text-[#6b7280]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="mx-auto mt-10 max-w-[900px] rounded-[16px] border border-[#e7e7e7] bg-[#f8f9fa] p-6 text-center sm:p-9"
          data-aos="fade-up"
        >
          <h4 className="text-[22px] font-bold">Still have a question?</h4>
          <p className="mx-auto mt-2 max-w-[680px] text-[15px] leading-[1.6] text-[#6b7280]">
            We&apos;d be happy to help you with any questions you have! Please let us know
            what you&apos;re looking for, and we&apos;ll do our best to assist you.
          </p>
          <Link
            href="/contact"
            className="bg-brand-ink mt-5 inline-flex h-[46px] items-center justify-center rounded-full px-7 text-[15px] font-medium text-white"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
