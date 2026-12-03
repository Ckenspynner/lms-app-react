import Image from "next/image";

const stats = [
  { icon: "/brand/icons/icon-24.svg", value: 1000, label: "Active Courses" },
  { icon: "/brand/icons/icon-25.svg", value: 250, label: "Tvet Trainers" },
  { icon: "/brand/icons/icon-26.svg", value: 20, label: "Organizations" },
  { icon: "/brand/icons/icon-27.svg", value: 10000, label: "Happy Learners" },
];

export function StatsSection() {
  return (
    <section className="relative z-10 -mt-[60px]">
      <div className="container-page">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex min-h-[132px] items-center rounded-[20px] border border-[#f0f0f0] bg-white p-6"
              data-aos="fade-up"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <Image
                src={stat.icon}
                alt=""
                width={81}
                height={81}
                className="mr-6 h-[81px] w-[81px] shrink-0"
              />
              <div>
                <h4 className="text-[24px] leading-[31px] font-bold text-[#191919]">
                  <span data-counter={stat.value}>{stat.value}</span>+
                </h4>
                <p className="mt-1 text-[15px] leading-[22.5px] text-[#6d6d6d]">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
