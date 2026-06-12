"use client";

import { motion } from "framer-motion";
import { useBooking } from "@/components/BookingProvider";
import { TAGLINE } from "@/lib/site";

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-burgundy text-white"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-copper/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-navy/50 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(44,7,14,0.55)_100%)]" />
      </div>

      <div className="mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center px-5 pb-24 pt-36 text-center sm:px-8">
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-copper-light backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          {TAGLINE}
        </motion.p>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-4xl text-balance text-4xl font-black uppercase leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          Show up on YouTube.
          <br />
          <span className="text-copper-light">Every single week.</span>
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl"
        >
          We turn your raw footage into polished long-form videos and
          scroll-stopping shorts — so you build trust and authority with buyers
          and sellers while you stay focused on closing deals.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-11 flex flex-col items-center gap-4 sm:flex-row"
        >
          <button
            onClick={openBooking}
            className="group rounded-full bg-copper px-9 py-4 text-base font-bold text-white shadow-xl shadow-copper/30 transition-all hover:-translate-y-0.5 hover:bg-copper-light hover:shadow-2xl hover:shadow-copper/40"
          >
            Book a Discovery Call
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </button>
          <a
            href="#why-trinova"
            className="rounded-full border border-white/25 px-9 py-4 text-base font-semibold text-white/90 transition hover:border-white/50 hover:bg-white/5"
          >
            See how it works
          </a>
        </motion.div>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-sm font-medium tracking-wide text-white/50"
        >
          Built for realtors and real estate teams who are done with
          inconsistent posting.
        </motion.p>
      </div>
    </section>
  );
}
