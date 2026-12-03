import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    title: "Quick Setup & Easy Management",
    quote:
      "TvetSchooLms transformed how I deliver competency-based training at my polytechnic. The setup was incredibly quick, and I love how easy it is to manage courses and track student progress.",
    name: "Stanley Omondi",
    role: "Trainer, Mawego National Polytechnic",
    initials: "SO",
    color: "#392c7d",
  },
  {
    title: "Clear Role Division",
    quote:
      "The clear division of roles is perfect for my institution - School Admin, Department Heads, Trainers/Instructors, and Students all have their own dashboards and permissions. Everyone knows exactly what they can do.",
    name: "Brian Changamu",
    role: "Trainer, Masala Institute",
    initials: "BC",
    color: "#f59e0b",
  },
  {
    title: "Auto-Generated E-Portfolio",
    quote:
      "The dynamic E-Portfolio is brilliant! It auto-generates from student coursework and achievements - no manual building required. My students and I can focus on learning with a bit of uploading while portfolios build themselves.",
    name: "Chrispine Odhiambo",
    role: "Trainer, Saiya National Polytechnic",
    initials: "CO",
    color: "#392c7d",
  },
  {
    title: "Learning Plan Generation",
    quote:
      "The automated learning plan generation from Occupational Standards and Curriculum is incredible! It saves me hours of manual planning and ensures my courses align perfectly with industry requirements.",
    name: "Alex Mwangi",
    role: "Trainer, Lion Institute",
    initials: "AM",
    color: "#6366f1",
  },
  {
    title: "Excellent Cohort Management",
    quote:
      "The cohort management and progress tracking features are exactly what I needed for my technical courses. I can now easily monitor student competencies and provide targeted support.",
    name: "Collins Ochieng",
    role: "Trainer, Nyang'oma Technical Institute",
    initials: "CO",
    color: "#e563f1",
  },
  {
    title: "Online Exams & Assessments",
    quote:
      "The online exams and assessments feature has transformed how I evaluate students. Automatic grading, instant results, and detailed analytics make my assessment work so much easier and more effective.",
    name: "Harun Koech",
    role: "Trainer, Bright Academy",
    initials: "HK",
    color: "#10b981",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="pt-[60px] pb-[60px]">
      <div className="container-page">
        <div className="text-center" data-aos="fade-up">
          <span className="eyebrow text-brand-pink">Testimonials</span>
          <h2 className="section-title">What TVET Educators Say About Us</h2>
        </div>

        <div className="mt-[40px] grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="testimonial-card"
              data-aos="fade-up"
              style={{ transitionDelay: `${(index % 3) * 90}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <h6 className="text-brand-ink text-[16px] leading-snug font-bold">
                  {testimonial.title}
                </h6>
                <Quote className="text-brand-pink/40 h-6 w-6 shrink-0" />
              </div>
              <p className="mt-3 text-[15px] leading-[22.5px] text-[#6b7280]">
                {testimonial.quote}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[13px] font-bold text-white"
                    style={{ backgroundColor: testimonial.color }}
                  >
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-brand-ink text-[14px] font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-[12px] text-[#6b7280]">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3 w-3 fill-[#ffc107] text-[#ffc107]" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
