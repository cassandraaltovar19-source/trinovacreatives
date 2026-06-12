"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    question: "How fast is your turnaround?",
    answer:
      "Most long-form videos are delivered within 48–72 hours, and short-form content typically within 24–48 hours. Exact timelines depend on your plan and volume — we'll set clear expectations during your discovery call so your publishing schedule never slips.",
  },
  {
    question: "What if I want changes to a video?",
    answer:
      "Revisions are part of the process, not an extra. Every deliverable includes revision rounds, and we keep refining until it sounds and looks like you. Most clients find we're dialed into their style within the first couple of videos.",
  },
  {
    question: "How do I send footage and receive finished videos?",
    answer:
      "Simple. You upload raw footage to a shared cloud folder (Google Drive, Dropbox, or Frame.io — whatever you already use), and we deliver finished videos, shorts, and thumbnails back to the same place, organized and ready to publish. If we manage your channel, we handle the publishing too.",
  },
  {
    question: "What happens on a discovery call?",
    answer:
      "It's a relaxed 30-minute conversation — no pressure, no hard pitch. We'll talk about your goals, look at your current content (or lack of it — that's fine too), explore where the opportunities are in your market, and figure out together whether we're the right fit.",
  },
  {
    question: "What does onboarding look like?",
    answer:
      "After your discovery call, we get you set up within days, not weeks. We learn your brand, voice, and market, set up your shared folders and publishing calendar, and walk you through exactly what to film. Your first videos are usually live within the first two weeks.",
  },
  {
    question: "Do I need fancy equipment or editing experience?",
    answer:
      "Not at all. A modern phone and decent lighting are enough to start — we'll give you simple filming guidelines that make a big difference. You never touch editing software. That's the whole point.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-burgundy/10 bg-white transition-colors hover:border-copper/40">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
      >
        <span className="font-display text-base font-extrabold uppercase tracking-wide text-burgundy sm:text-lg">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-burgundy/5 text-burgundy"
          aria-hidden="true"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
            <path
              d="M8 1v14M1 8h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-7 pb-7 leading-relaxed text-ink/65">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-copper">
            FAQ
          </p>
          <h2 className="font-display text-balance text-3xl font-black uppercase leading-tight text-burgundy sm:text-5xl">
            Questions, answered
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.05} y={16}>
              <FAQItem
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
