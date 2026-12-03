import { Monitor, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const stats = [
  { icon: "/brand/icons/icon-24.svg", value: 1000, label: "Active Courses" },
  { icon: "/brand/icons/icon-25.svg", value: 250, label: "Tvet Trainers" },
  { icon: "/brand/icons/icon-26.svg", value: 20, label: "Organizations" },
  { icon: "/brand/icons/icon-27.svg", value: 10000, label: "Happy Learners" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,#fdf2f4_0%,#f7f3fb_45%,#eef7fb_100%)] pt-[120px] pb-[60px]">
      <Image
        src="/brand/bg/bg-3.png"
        alt=""
        width={1187}
        height={1843}
        aria-hidden
        loading="eager"
        className="float-slow pointer-events-none absolute -top-52 -left-40 w-[620px] max-w-none opacity-50"
      />
      <Image
        src="/brand/bg/bg-4.png"
        alt=""
        width={1109}
        height={1310}
        aria-hidden
        className="float-slower pointer-events-none absolute -top-24 -right-32 w-[520px] max-w-none opacity-40"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div data-aos="fade-up">
            <h1 className="text-brand-ink mt-3 text-[42px] leading-[1.12] font-bold tracking-[-0.02em] sm:text-[54px]">
              Launch Your <span className="text-brand-pink">Learning Platform</span> in
              Minutes
            </h1>
            <p className="mt-5 max-w-[560px] text-[18px] leading-[1.65] text-[#5d5d5d]">
              Create a fully branded learning experience for your school, university, or
              training center.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-pink h-[50px] px-7 text-[15px]">
                <Zap className="h-4 w-4" />
                Start LMS Free Trial
              </Link>
              <a
                href="https://demo.tvetschoolms.co.ke/"
                target="_blank"
                rel="noreferrer"
                className="btn-outline-purple h-[50px] px-7 text-[15px]"
              >
                <Monitor className="h-4 w-4" />
                LMS Demo
              </a>
            </div>

            <div className="mt-10">
              <h5 className="text-brand-ink text-[16px] font-bold">
                Trusted by educators
              </h5>
              <div className="mt-1 flex items-end gap-2">
                <h2 className="text-brand-ink text-[30px] leading-none font-bold">
                  <span data-counter="20">20</span>+
                </h2>
                <span className="text-brand-ink pb-0.5 text-[18px] font-semibold">
                  Organizations
                </span>
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-center"
            data-aos="fade-up"
            style={{ transitionDelay: "120ms" }}
          >
            <Image
              src="/brand/hero/hero-2.png"
              alt="TvetSchooLms platform"
              width={484}
              height={515}
              priority
              className="h-auto w-full max-w-[560px]"
            />
          </div>
        </div>

        <div className="relative z-10 mt-14 rounded-[20px] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.07)] sm:p-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="flex items-center gap-4"
                data-aos="fade-up"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <Image
                  src={stat.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
                <div>
                  <p className="text-brand-ink text-[26px] leading-none font-bold">
                    <span data-counter={stat.value}>
                      {stat.value.toLocaleString("en-US")}
                    </span>
                    +
                  </p>
                  <p className="mt-1 text-[14px] text-[#5d5d5d]">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
