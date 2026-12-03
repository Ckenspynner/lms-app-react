import Image from "next/image";

const benefits = [
  {
    icon: "/brand/icons/icon-22.svg",
    text: "Launch in under 5 minutes, with easy setup",
  },
  {
    icon: "/brand/icons/icon-17.svg",
    text: "Fully hosted on secure cloud infrastructure",
  },
  {
    icon: "/brand/icons/icon-23.svg",
    text: "Complete data isolation for each organization",
  },
  {
    icon: "/brand/icons/icon-16.svg",
    text: "Dedicated support & regular updates",
  },
];

export function BenefitsSection() {
  return (
    <section className="pt-20 pb-0">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <div data-aos="fade-up">
            <span className="eyebrow text-brand-pink">Platform Benefits</span>
            <h2 className="section-title">Why Organizations Choose TvetSchooLms</h2>
            <p className="mt-2 text-[16px] text-[#6b7280]">
              Powerful features designed for modern education.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.text}
                className="flex items-center gap-4 rounded-[16px] border border-[#f0f0f0] bg-white p-4"
                data-aos="fade-up"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <Image
                  src={benefit.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0"
                />
                <p className="text-[15px] leading-[1.5] text-[#4f4f4f]">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center" data-aos="fade-left">
          <Image
            src="/brand/bg/bg-2.png"
            alt=""
            width={706}
            height={707}
            aria-hidden
            className="absolute inset-0 m-auto h-auto w-full opacity-80"
          />
          <Image
            src="/brand/feature/feature-16.png"
            alt="Platform"
            width={427}
            height={585}
            className="relative z-10 h-auto w-full max-w-[427px]"
          />
        </div>
      </div>
    </section>
  );
}
