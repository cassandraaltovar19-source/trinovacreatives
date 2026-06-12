import { Reveal } from "@/components/Reveal";

const pillars = [
  {
    number: "01",
    title: "Consistency, handled",
    body: "You film once. We turn it into a steady stream of long-form videos and shorts that publish on schedule — week after week, without you chasing deadlines.",
  },
  {
    number: "02",
    title: "Authority that compounds",
    body: "Every polished video positions you as the local expert. When buyers and sellers binge your content, the listing conversation gets a lot easier.",
  },
  {
    number: "03",
    title: "Trust before the handshake",
    body: "Professional content means clients feel like they know you before they ever call. You show up to appointments already chosen.",
  },
];

export function WhyTrinova() {
  return (
    <section id="why-trinova" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper">
              Why Trinova
            </p>
            <h2 className="font-display text-balance text-3xl font-black uppercase leading-tight text-burgundy sm:text-5xl">
              Your content engine, without the workload
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
              Most realtors don&apos;t struggle with ideas — they struggle with
              everything after the camera stops. Editing, repurposing,
              thumbnails, uploading, optimizing. We take all of it off your
              plate.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.number} delay={i * 0.1}>
              <div className="group rounded-2xl border border-burgundy/10 bg-cream/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 hover:bg-cream hover:shadow-[0_20px_50px_rgba(63,11,20,0.08)] sm:p-10">
                <span className="font-display text-sm font-bold text-copper">
                  {pillar.number}
                </span>
                <h3 className="font-display mt-3 text-xl font-extrabold uppercase tracking-wide text-burgundy sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-4 leading-relaxed text-ink/65">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
