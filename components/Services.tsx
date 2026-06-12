import { Reveal } from "@/components/Reveal";

const services = [
  {
    title: "Long-form YouTube Editing",
    body: "Cinematic, retention-focused edits that keep viewers watching your market updates, listing tours, and neighborhood guides to the end.",
    icon: (
      <path d="M4 7a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7Zm10 4.5v9l8-4.5-8-4.5Z" />
    ),
  },
  {
    title: "Short-form Video Editing",
    body: "Your best moments, recut into Shorts, Reels, and TikToks designed to stop the scroll and pull new audiences into your world.",
    icon: (
      <path d="M11 3a3 3 0 0 0-3 3v20a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H11Zm3 9v8l7-4-7-4Z" />
    ),
  },
  {
    title: "Thumbnail Design",
    body: "Click-worthy thumbnails crafted to win the first impression — because the best video means nothing if no one clicks it.",
    icon: (
      <path d="M4 8a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8Zm7 5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-4.5 11h19l-6.5-9-5 6-3-3.5-4.5 6.5Z" />
    ),
  },
  {
    title: "YouTube Channel Management",
    body: "Uploads, titles, descriptions, tags, and scheduling — your channel runs like a well-oiled machine without you logging in.",
    icon: (
      <path d="M16 4a12 12 0 1 0 12 12h-3a9 9 0 1 1-9-9V4Zm2 2.5V14h7.5A9.04 9.04 0 0 0 18 6.5Z" />
    ),
  },
  {
    title: "Branding",
    body: "A cohesive visual identity across every video, thumbnail, and channel asset — so your content is recognizable at a glance.",
    icon: (
      <path d="M16 3l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3L16 22l-7.4 4 1.4-8.3-6-5.9 8.3-1.2L16 3Z" />
    ),
  },
  {
    title: "Content Strategy",
    body: "A clear plan for what to film and when to publish, built around what buyers and sellers in your market actually search for.",
    icon: (
      <path d="M5 27V14h5v13H5Zm8.5 0V5h5v22h-5ZM22 27V11h5v16h-5Z" />
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper">
            Services
          </p>
          <h2 className="font-display text-balance text-3xl font-black uppercase leading-tight text-burgundy sm:text-5xl">
            Everything your channel needs. One partner.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/65">
            From the first cut to the final upload — we handle the entire
            content pipeline so you only have to do one thing: press record.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-burgundy/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(63,11,20,0.1)]">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-copper transition-transform duration-300 group-hover:scale-x-100" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-burgundy/5 text-burgundy transition-colors duration-300 group-hover:bg-copper group-hover:text-white">
                  <svg
                    viewBox="0 0 32 32"
                    className="h-6 w-6"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {service.icon}
                  </svg>
                </span>
                <h3 className="font-display mt-6 text-lg font-extrabold uppercase tracking-wide text-burgundy">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/65">
                  {service.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
