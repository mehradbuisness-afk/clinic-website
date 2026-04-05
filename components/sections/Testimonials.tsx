"use client";

import {
  motion,
  AnimatePresence,
  useInView,
  type Variants,
} from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { clinicConfig } from "@/clinic.config";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";

const AUTOPLAY_INTERVAL = 5000;

// ─── Star rating ──────────────────────────────────────────────────────────────

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3 h-3 ${i < count ? "fill-[#C9A96E]" : "fill-white/10"}`}
          viewBox="0 0 12 12"
          aria-hidden
        >
          <path d="M6 .5l1.545 3.13 3.455.502-2.5 2.437.59 3.44L6 8.385 2.91 9.009l.59-3.44L1 3.132l3.455-.502z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Single testimonial card ──────────────────────────────────────────────────

interface TestimonialCardProps {
  name: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  verifiedLabel: string;
}

function TestimonialCard({
  name,
  rating,
  text,
  service,
  date,
  verifiedLabel,
}: TestimonialCardProps) {
  return (
    <div className="relative flex flex-col h-full p-8 sm:p-10 rounded-2xl border border-white/[0.07] bg-[#0E0C18] overflow-hidden">
      {/* Large decorative quote mark */}
      <span
        className="absolute top-6 right-8 font-display text-8xl text-[#C9A96E]/08 leading-none select-none pointer-events-none"
        aria-hidden
      >
        "
      </span>

      {/* Stars + service badge */}
      <div className="flex items-center justify-between mb-6">
        <Stars count={rating} />
        <span className="text-[0.6rem] uppercase tracking-widest text-white/20 border border-white/[0.06] rounded-full px-2.5 py-1">
          {service}
        </span>
      </div>

      {/* Quote */}
      <p className="text-white/70 text-base sm:text-lg leading-relaxed font-light flex-1 mb-8">
        "{text}"
      </p>

      {/* Footer */}
      <div className="flex items-end justify-between border-t border-white/[0.06] pt-5">
        <div>
          <p className="text-white font-medium text-sm">{name}</p>
          <p className="text-[#C9A96E]/50 text-[0.65rem] uppercase tracking-widest mt-0.5">
            {verifiedLabel} · {date}
          </p>
        </div>
        {/* Verified checkmark */}
        <div className="flex items-center justify-center w-7 h-7 rounded-full border border-[#C9A96E]/20 bg-[#C9A96E]/5">
          <svg className="w-3 h-3 fill-[#C9A96E]/60" viewBox="0 0 12 12" aria-hidden>
            <path d="M10 3L5 9 2 6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─── Dot indicators ───────────────────────────────────────────────────────────

function Dots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-label={`Go to testimonial ${i + 1}`}
          className="group p-1"
        >
          <motion.span
            className="block rounded-full bg-white/20"
            animate={{
              width: i === active ? 24 : 6,
              backgroundColor:
                i === active ? "#C9A96E" : "rgba(255,255,255,0.2)",
            }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{ height: 6 }}
          />
        </button>
      ))}
    </div>
  );
}

// ─── Arrow button ─────────────────────────────────────────────────────────────

function Arrow({
  dir,
  onClick,
}: {
  dir: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08, borderColor: "rgba(201,169,110,0.5)" }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
      aria-label={dir === "prev" ? "Previous" : "Next"}
    >
      <svg
        className={`w-4 h-4 ${dir === "prev" ? "rotate-180" : ""}`}
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </motion.button>
  );
}

// ─── Slide variants ───────────────────────────────────────────────────────────

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    transition: { duration: 0.4, ease: "easeIn" },
  }),
};

// ─── Section ─────────────────────────────────────────────────────────────────

export default function Testimonials() {
  const { lang } = useLanguage();
  const t = translations[lang].testimonials;
  const testimonials = clinicConfig.testimonials;

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: false, margin: "-100px" });

  const go = useCallback(
    (next: number) => {
      const wrapped = (next + testimonials.length) % testimonials.length;
      setDirection(next > index ? 1 : -1);
      setIndex(wrapped);
    },
    [index, testimonials.length]
  );

  // Auto-advance when visible and not paused
  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => go(index + 1), AUTOPLAY_INTERVAL);
    return () => clearInterval(id);
  }, [inView, paused, index, go]);

  const current = testimonials[index];

  // Section entrance variants
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };
  const headerInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-28 px-5 bg-[#080810] overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-0 w-[500px] h-[500px] -translate-y-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at left, rgba(201,169,110,0.04) 0%, transparent 65%)",
        }}
        aria-hidden
      />
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/10 to-transparent"
        aria-hidden
      />

      <div className="max-w-3xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          className="mb-14"
        />

        {/* Carousel */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate={headerInView ? "show" : "hidden"}
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl" style={{ minHeight: 320 }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <TestimonialCard
                  name={current.name}
                  rating={current.rating}
                  text={current.text}
                  service={current.service}
                  date={current.date}
                  verifiedLabel={t.verifiedClient}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-7 px-1">
            <Dots
              count={testimonials.length}
              active={index}
              onSelect={(i) => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
            />
            <div className="flex items-center gap-2">
              <Arrow dir="prev" onClick={() => go(index - 1)} />
              <Arrow dir="next" onClick={() => go(index + 1)} />
            </div>
          </div>

          {/* Progress bar */}
          <motion.div
            key={`progress-${index}`}
            className="absolute bottom-[-2px] left-0 h-px bg-[#C9A96E]/40 rounded-full"
            initial={{ width: "0%" }}
            animate={paused ? {} : { width: "100%" }}
            transition={{ duration: AUTOPLAY_INTERVAL / 1000, ease: "linear" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
