import { Reveal } from "@/components/Reveal";

// Placeholder testimonials — replace with real client quotes as they come in.
const testimonials = [
  {
    quote:
      "I went from posting once a month — when I remembered — to publishing every single week. Sellers now mention my videos in listing appointments before I even bring them up.",
    name: "Sarah Mitchell",
    role: "Realtor · Austin, TX",
  },
  {
    quote:
      "The quality is on another level. Our team's channel finally looks like the brand we've been building for ten years, and we haven't touched an editing timeline once.",
    name: "David Chen",
    role: "Team Lead · Pacific Coast Realty",
  },
  {
    quote:
      "I record on Saturday morning and everything else just happens. Long-form, shorts, thumbnails — done. It's the easiest part of my business now.",
    name: "Amanda Rodriguez",
    role: "Broker Associate · Miami, FL",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper">
            Testimonials
          </p>
          <h2 className="font-display text-balance text-3xl font-black uppercase leading-tight text-burgundy sm:text-5xl">
            Trusted by agents who show up
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-burgundy/10 bg-white p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(63,11,20,0.1)]">
                <div>
                  <svg
                    viewBox="0 0 32 24"
                    className="h-6 w-8 text-copper"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M0 24V13.7C0 5.8 4.5 1.2 12.3 0l1.5 3.4c-4.4 1.3-6.6 3.8-6.9 7.3H13V24H0Zm19 0V13.7C19 5.8 23.5 1.2 31.3 0l1.5 3.4c-4.4 1.3-6.6 3.8-6.9 7.3H32V24H19Z" />
                  </svg>
                  <blockquote className="mt-6 leading-relaxed text-ink/75">
                    {testimonial.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-8 border-t border-burgundy/10 pt-6">
                  <p className="font-display text-sm font-extrabold uppercase tracking-wide text-burgundy">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-sm text-ink/50">{testimonial.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
