import { Reveal } from "@/components/Reveal";

const audiences = [
  {
    title: "Realtors",
    body: "You're the face of your business — and your next client is already watching video to choose their agent. We make sure what they find is polished, consistent, and unmistakably you.",
    points: [
      "Stand out in a crowded local market",
      "Turn one filming day into weeks of content",
      "Win listings before the first meeting",
    ],
  },
  {
    title: "Real Estate Teams",
    body: "A team with a content engine outgrows a team without one. We keep every agent visible and your brand consistent — across long-form, shorts, and thumbnails.",
    points: [
      "One consistent brand across every agent",
      "Scalable content production that grows with you",
      "Recruiting power that attracts top producers",
    ],
  },
];

export function WhoWeHelp() {
  return (
    <section
      id="who-we-help"
      className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute right-[-15%] top-[-20%] h-[28rem] w-[28rem] rounded-full bg-copper/15 blur-[130px]" />
        <div className="absolute bottom-[-25%] left-[-10%] h-[26rem] w-[26rem] rounded-full bg-burgundy/40 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper-light">
            Who We Help
          </p>
          <h2 className="font-display text-balance text-3xl font-black uppercase leading-tight sm:text-5xl">
            Made for the people who sell homes
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            We work exclusively with real estate professionals — which means we
            already speak your language, know your market, and understand what
            your clients want to watch.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {audiences.map((audience, i) => (
            <Reveal key={audience.title} delay={i * 0.12}>
              <div className="group h-full rounded-3xl border border-white/10 bg-white/5 p-9 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-copper/50 hover:bg-white/[0.08] sm:p-12">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-copper-light sm:text-3xl">
                  {audience.title}
                </h3>
                <p className="mt-5 leading-relaxed text-white/70">
                  {audience.body}
                </p>
                <ul className="mt-7 space-y-3.5">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <svg
                        viewBox="0 0 20 20"
                        className="mt-1 h-4 w-4 shrink-0 text-copper"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M7.6 13.2 3.9 9.5 2.5 11l5.1 5L17.5 6l-1.4-1.4-8.5 8.6Z" />
                      </svg>
                      <span className="text-sm font-medium leading-relaxed text-white/85">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
