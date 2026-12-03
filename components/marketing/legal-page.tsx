export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[120px] pb-20">
      <div className="container-page">
        <div
          className="mx-auto mb-6 max-w-[1076px] rounded-[16px] border border-[#f0f0f0] bg-white/95 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-12"
          data-aos="fade-up"
        >
          <div className="mb-[30px] border-b border-[#e9ecef] pb-6 text-center">
            <h1 className="text-[50px] leading-[65px] font-bold text-black">{title}</h1>
            <p className="mt-2 text-[15px] leading-[22.5px] text-[#677788]">
              Last Updated: {updated}
            </p>
          </div>

          <div className="text-[15px] leading-[25.5px] text-[#555]">
            <p className="mb-5">{intro}</p>
            {sections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-brand-purple mt-7 mb-3 text-[20px] leading-[26px] font-bold">
                  {section.heading}
                </h3>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mb-5">
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mb-5 list-disc space-y-1 pl-6">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-[#e7e7e7] pt-6 text-center text-[14px] text-[#6b7280]">
            If you have any questions, please reach out to us at{" "}
            <a
              href="mailto:info@tvetschoolms.co.ke"
              className="text-brand-pink font-semibold"
            >
              info@tvetschoolms.co.ke
            </a>
            .
          </div>
        </div>
      </div>
    </section>
  );
}
