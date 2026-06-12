"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useTransform, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, to, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
    </span>
  );
}

const stats = [
  { value: 10, suffix: "+", label: "Hours back in your week" },
  { value: 48, suffix: "h", label: "Average edit turnaround" },
  { value: 52, suffix: "", label: "Weeks of consistent publishing a year" },
  { value: 100, suffix: "%", label: "Done-for-you, start to finish" },
];

const benefits = [
  {
    title: "Save time",
    body: "Reclaim the hours you'd lose to editing and spend them where you earn — with clients and listings.",
  },
  {
    title: "Stay consistent",
    body: "A publishing rhythm that never slips, even during your busiest closing season.",
  },
  {
    title: "Build authority",
    body: "Become the agent your market already knows and trusts before they ever reach out.",
  },
  {
    title: "Increase visibility",
    body: "Long-form builds depth, shorts build reach. Together they keep you in front of the right people.",
  },
  {
    title: "Look professional",
    body: "Broadcast-quality edits and thumbnails that reflect the caliber of service you actually deliver.",
  },
];

export function Results() {
  return (
    <section id="results" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper">
            Results &amp; Benefits
          </p>
          <h2 className="font-display text-balance text-3xl font-black uppercase leading-tight text-burgundy sm:text-5xl">
            What changes when content runs itself
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-burgundy/10 bg-burgundy/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center bg-white px-6 py-10 text-center"
            >
              <span className="font-display text-5xl font-black text-burgundy">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-3 max-w-44 text-sm font-semibold leading-snug text-ink/55">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={(i % 3) * 0.08}>
              <div className="border-l-2 border-copper pl-6">
                <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-burgundy">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-ink/65">
                  {benefit.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
