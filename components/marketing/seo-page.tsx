import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type SeoFeature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export type SeoFaq = {
  question: string;
  answer: string;
};

export type SeoPageProps = {
  heroTitle: ReactNode;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  heroCta: { label: string; href: string };
  introEyebrow: string;
  introTitle: string;
  introParagraphs: ReactNode[];
  introCta: { label: string; href: string };
  introImage: string;
  introImageAlt: string;
  featuresTitle: string;
  featuresDescription: string;
  features: SeoFeature[];
  faqs: SeoFaq[];
  faqDescription: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
};

export function SeoPage({
  heroTitle,
  heroDescription,
  heroImage,
  heroImageAlt,
  heroCta,
  introEyebrow,
  introTitle,
  introParagraphs,
  introCta,
  introImage,
  introImageAlt,
  featuresTitle,
  featuresDescription,
  features,
  faqs,
  faqDescription,
  ctaTitle,
  ctaDescription,
  ctaPrimary,
  ctaSecondary,
}: SeoPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#392C7D_0%,#1a1a2e_100%)] pt-24 pb-20 text-white sm:pt-[110px]">
        <div className="container-page relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7" data-aos="fade-up">
              <h1 className="text-[38px] leading-[1.15] font-bold tracking-[-0.01em] text-white sm:text-[46px]">
                {heroTitle}
              </h1>
              <p className="mt-5 max-w-[620px] text-[18px] leading-[1.65] text-white/50">
                {heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={heroCta.href} className="btn-pink h-[50px] px-6 text-[15px]">
                  <ZapIcon /> {heroCta.label}
                </Link>
                <a
                  href="https://demo.tvetschoolms.co.ke/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-purple inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/60 bg-transparent px-6 text-[15px] font-medium text-white transition-colors hover:bg-white"
                >
                  <MonitorIcon /> LMS Demo
                </a>
              </div>
            </div>
            <div
              className="hidden text-center lg:col-span-5 lg:block"
              data-aos="fade-up"
              style={{ transitionDelay: "120ms" }}
            >
              <Image
                src={heroImage}
                alt={heroImageAlt}
                width={730}
                height={600}
                priority
                className="mx-auto h-auto max-h-[400px] w-full object-contain"
              />
            </div>
          </div>
        </div>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-20 bg-white"
          style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}
        />
      </section>

      <section className="py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div data-aos="fade-right">
              <span className="text-brand-pink text-[14px] font-bold tracking-[0.08em] uppercase">
                {introEyebrow}
              </span>
              <h2 className="text-brand-ink mt-2 text-[34px] leading-[1.25] font-bold sm:text-[38px]">
                {introTitle}
              </h2>
              <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-[#6b7280]">
                {introParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <Link
                href={introCta.href}
                className="btn-purple mt-6 h-[46px] px-5 text-[15px]"
              >
                {introCta.label}
              </Link>
            </div>

            <div className="text-center" data-aos="fade-left">
              <Image
                src={introImage}
                alt={introImageAlt}
                width={1024}
                height={720}
                className="h-auto w-full rounded-[16px] shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9fa] py-20">
        <div className="container-page">
          <div className="mx-auto max-w-[720px] text-center" data-aos="fade-up">
            <h2 className="text-brand-ink text-[34px] font-bold sm:text-[38px]">
              {featuresTitle}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.7] text-[#6b7280]">
              {featuresDescription}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                data-aos="fade-up"
                style={{ transitionDelay: `${(index % 3) * 90}ms` }}
                className="hover:border-brand-pink/20 rounded-[20px] border border-[#f0f0f0] bg-white px-[30px] py-10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[5px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
              >
                <span className="bg-brand-pink/10 text-brand-pink mb-[25px] flex h-[60px] w-[60px] items-center justify-center rounded-[15px]">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h5 className="text-brand-ink text-[18px] font-bold">{feature.title}</h5>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#6b7280]">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9fa] pb-20">
        <div className="container-page">
          <div className="mx-auto max-w-[760px] text-center" data-aos="fade-up">
            <h2 className="text-brand-ink text-[34px] font-bold sm:text-[38px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-[16px] text-[#6b7280]">{faqDescription}</p>
          </div>

          <div className="mx-auto mt-10 max-w-[820px] space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-[12px] border-none bg-white shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
                data-aos="fade-up"
              >
                <summary className="text-brand-ink flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-[16px] font-semibold">
                  {faq.question}
                  <span className="text-brand-purple text-[20px] font-normal transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-[15px] leading-[1.7] text-[#6b7280]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#392C7D_0%,#1a1a2e_100%)] py-20 text-center text-white">
        <div className="container-page" data-aos="fade-up">
          <h2 className="text-[34px] font-bold text-white sm:text-[38px]">{ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            {ctaDescription}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={ctaPrimary.href} className="btn-pink h-[50px] px-7 text-[15px]">
              {ctaPrimary.label}
            </Link>
            <Link
              href={ctaSecondary.href}
              className="hover:text-brand-purple inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/60 px-7 text-[15px] font-medium text-white transition-colors hover:bg-white"
            >
              {ctaSecondary.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ZapIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}
