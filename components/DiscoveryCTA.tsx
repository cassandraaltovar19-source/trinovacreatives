"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { useBooking } from "@/components/BookingProvider";

const expectations = [
  {
    title: "Discuss your goals",
    body: "Where you want your brand and channel to be — and what's been getting in the way.",
  },
  {
    title: "Review your content needs",
    body: "What you're publishing now, what's working, and what's missing.",
  },
  {
    title: "Explore the opportunities",
    body: "Where video can actually move the needle in your specific market.",
  },
  {
    title: "See if we're a fit",
    body: "An honest conversation — if we're not the right partner, we'll tell you.",
  },
];

export function DiscoveryCTA() {
  const { openBooking } = useBooking();

  return (
    <section
      id="book-a-call"
      className="relative isolate overflow-hidden bg-burgundy py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-30%] h-[30rem] w-[40rem] -translate-x-1/2 rounded-full bg-copper/20 blur-[140px]" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[26rem] w-[26rem] rounded-full bg-navy/50 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper-light">
            Book a Discovery Call
          </p>
          <h2 className="font-display mx-auto max-w-3xl text-balance text-3xl font-black uppercase leading-tight sm:text-5xl">
            Ready to become the agent everyone watches?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            A free 30-minute call. No pressure, no obligations — just a clear
            picture of what consistent content could do for your business.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 text-left sm:grid-cols-2">
          {expectations.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} y={20}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <span className="font-display mt-0.5 text-sm font-bold text-copper-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <motion.button
            onClick={openBooking}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="mt-14 rounded-full bg-copper px-12 py-5 text-lg font-bold text-white shadow-2xl shadow-copper/30 transition-colors hover:bg-copper-light"
          >
            Book Your Discovery Call →
          </motion.button>
          <p className="mt-5 text-sm text-white/50">
            Free · 30 minutes · Zero commitment
          </p>
        </Reveal>
      </div>
    </section>
  );
}
