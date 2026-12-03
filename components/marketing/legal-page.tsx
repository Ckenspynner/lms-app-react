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
    <section className="bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] pt-[140px] pb-16">
      <div className="container-page">
        <div
          className="mx-auto max-w-[1000px] rounded-[20px] border border-[#f0f0f0] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-12"
          data-aos="fade-up"
        >
          <div className="text-center">
            <h1 className="text-brand-ink text-[42px] font-bold">{title}</h1>
            <p className="mt-2 text-[15px] text-[#6b7280]">Last Updated: {updated}</p>
          </div>

          <div className="mt-8 space-y-7 text-[15px] leading-[1.8] text-[#4f4f4f]">
            <p>{intro}</p>
            {sections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-brand-ink text-[22px] font-bold">
                  {section.heading}
                </h3>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-2">
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mt-3 list-disc space-y-2 pl-6">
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
