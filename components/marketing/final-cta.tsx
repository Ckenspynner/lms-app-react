import Image from "next/image";
import Link from "next/link";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20">
      <Image
        src="/brand/bg/bg-5.png"
        alt=""
        width={354}
        height={538}
        aria-hidden
        className="pointer-events-none absolute top-6 -left-20 w-[260px] opacity-60"
      />
      <Image
        src="/brand/bg/bg-6.png"
        alt=""
        width={357}
        height={538}
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 w-[260px] opacity-60"
      />

      <div className="container-page relative grid gap-5 md:grid-cols-2">
        <div
          className="relative min-h-[255px] overflow-hidden rounded-[20px] bg-[linear-gradient(120deg,#fdf2f4,#f3e8ff)] px-10 pt-10"
          data-aos="fade-right"
        >
          <div className="relative z-10 max-w-[70%]">
            <h4 className="text-brand-ink text-[24px] leading-tight font-bold">
              Ready to Transform Your Learning?
            </h4>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#5d5d5d]">
              Create your organization and start delivering courses in minutes.
            </p>
            <Link href="/signup" className="btn-pink mt-5 h-[46px] px-7">
              Start Free Trial
            </Link>
          </div>
          <Image
            src="/brand/feature/feature-15.png"
            alt=""
            width={427}
            height={585}
            className="pointer-events-none absolute right-0 -bottom-8 hidden h-[240px] w-auto md:block"
          />
        </div>

        <div
          className="bg-brand-ink relative min-h-[255px] overflow-hidden rounded-[20px] px-10 pt-10"
          data-aos="fade-left"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="relative z-10 max-w-[70%]">
            <h4 className="text-[24px] leading-tight font-bold text-white">
              Questions? We&apos;re Here to Help
            </h4>
            <p className="mt-2 text-[15px] leading-[1.6] text-white/70">
              Schedule a demo or chat with our team.
            </p>
            <Link href="/contact" className="btn-pink mt-5 h-[46px] px-7">
              Contact Us
            </Link>
          </div>
          <Image
            src="/brand/feature/feature-14.png"
            alt=""
            width={427}
            height={585}
            className="pointer-events-none absolute right-0 -bottom-8 hidden h-[240px] w-auto md:block"
          />
        </div>
      </div>
    </section>
  );
}
