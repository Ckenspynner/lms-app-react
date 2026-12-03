import { Monitor, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[115px] pb-[128px] lg:pt-[120px] lg:pb-[100px]">
      <Image
        src="/brand/bg/bg-3.png"
        alt=""
        width={1187}
        height={1843}
        aria-hidden
        loading="eager"
        className="pointer-events-none absolute top-0 left-0 w-[1187px] max-w-none"
      />
      <Image
        src="/brand/bg/bg-4.png"
        alt=""
        width={1109}
        height={1310}
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 w-[1109px] max-w-none"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <div data-aos="fade-up">
            <h1 className="mt-4 text-[26px] leading-[1.3] font-bold tracking-[-0.02em] text-[#191919] sm:text-[36px] md:text-[42px] lg:text-[50px] lg:leading-[65px]">
              Launch Your <span className="text-brand-pink">Learning Platform</span> in
              Minutes
            </h1>
            <p className="mt-6 mb-[24px] text-[14px] leading-[21px] text-[#6d6d6d] sm:text-[18px] sm:leading-[27px] lg:mb-[30px]">
              Create a fully branded learning experience for your school, university, or
              training center.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="btn-pink h-[39px] rounded-[24px] px-3 text-[14px] lg:h-[44px] lg:px-4 lg:text-[16px]"
              >
                <Zap className="h-4 w-4" />
                Start LMS Free Trial
              </Link>
              <a
                href="https://demo.tvetschoolms.co.ke/"
                target="_blank"
                rel="noreferrer"
                className="btn-outline-purple h-[39px] rounded-[24px] px-3 text-[14px] lg:h-[44px] lg:px-4 lg:text-[16px]"
              >
                <Monitor className="h-4 w-4" />
                LMS Demo
              </a>
            </div>

            <div className="mt-10 lg:mt-12">
              <h5 className="mb-2 text-[18px] leading-[23.4px] font-bold text-[#6d6d6d] lg:text-[20px] lg:leading-[26px]">
                Trusted by educators
              </h5>
              <div className="flex items-end gap-5">
                <h2 className="text-[36px] leading-[32px] font-bold text-[#191919] lg:text-[48px] lg:leading-[62.4px]">
                  <span data-counter="20">20</span>+
                </h2>
                <span className="pb-0.5 text-[36px] leading-[32px] font-bold text-[#191919] lg:pb-1 lg:text-[48px] lg:leading-[62.4px]">
                  Organizations
                </span>
              </div>
            </div>
          </div>

          <div
            className="hidden items-center justify-start lg:flex"
            data-aos="fade-up"
            style={{ transitionDelay: "120ms" }}
          >
            <Image
              src="/brand/hero/hero-2.png"
              alt="TvetSchooLms platform"
              width={484}
              height={515}
              priority
              sizes="484px"
              className="h-auto w-full max-w-[484px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
