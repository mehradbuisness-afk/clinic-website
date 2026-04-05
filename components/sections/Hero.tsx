"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useChat } from "@/context/ChatContext";
import { translations } from "@/lib/i18n";

// ─── Animation variants ───────────────────────────────────────────────────────

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.4, ease: "easeOut" } },
};

// ─── Decorative background ────────────────────────────────────────────────────

function HeroBackground() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B14] via-[#0F0D1A] to-[#130C1A]" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A96E 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Primary gold glow — behind headline */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,110,0.13) 0%, transparent 65%)",
        }}
        animate={
          shouldReduce
            ? {}
            : { scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Ambient top-right rose glow */}
      <motion.div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,94,82,0.12) 0%, transparent 70%)",
        }}
        animate={
          shouldReduce
            ? {}
            : { scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />

      {/* Ambient bottom-left gold glow */}
      <motion.div
        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,110,0.08) 0%, transparent 70%)",
        }}
        animate={
          shouldReduce
            ? {}
            : { scale: [1, 1.12, 1], opacity: [0.5, 0.8, 0.5] }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      {/* Top edge line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/20 to-transparent" />
      {/* Bottom edge line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/15 to-transparent" />

      {/* Vertical side accents */}
      <div className="absolute left-8 top-[20%] h-[60%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent hidden lg:block" />
      <div className="absolute right-8 top-[20%] h-[60%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent hidden lg:block" />
    </div>
  );
}

// ─── Ornamental divider ───────────────────────────────────────────────────────

function OrnamentLine() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A96E]/50" />
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        className="fill-[#C9A96E]/60"
        aria-hidden
      >
        <polygon points="5,0 10,5 5,10 0,5" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A96E]/50" />
    </div>
  );
}

// ─── CTA buttons ─────────────────────────────────────────────────────────────

function BookButton({ label }: { label: string }) {
  const { open } = useChat();
  return (
    <button
      onClick={open}
      className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full overflow-hidden text-sm font-medium tracking-wide text-[#0B0B14] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
      style={{ background: "#C9A96E" }}
    >
      {/* shimmer overlay */}
      <span
        className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
        }}
        aria-hidden
      />
      <span className="relative">{label}</span>
      <svg
        className="relative w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden
      >
        <path d="M2 7h10M8 3l4 4-4 4" />
      </svg>
    </button>
  );
}

function ExploreButton({ label }: { label: string }) {
  return (
    <a
      href="/services"
      className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide text-white/70 border border-white/15 hover:border-[#C9A96E]/50 hover:text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
    >
      {label}
      <svg
        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 opacity-50"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden
      >
        <path d="M2 7h10M8 3l4 4-4 4" />
      </svg>
    </a>
  );
}

// ─── Stats strip ─────────────────────────────────────────────────────────────

function StatsStrip({
  stats,
}: {
  stats: readonly { value: string; label: string }[];
}) {
  return (
    <div className="flex items-stretch justify-center mt-14">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`px-8 text-center ${
            i !== 0 ? "border-l border-white/[0.08]" : ""
          }`}
        >
          <p className="text-2xl sm:text-3xl font-light text-white mb-1 tracking-tight">
            {stat.value}
          </p>
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-white/30">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Scroll indicator ─────────────────────────────────────────────────────────

function ScrollIndicator({ label }: { label: string }) {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
    >
      <span className="text-[0.6rem] uppercase tracking-[0.25em] text-white/25">
        {label}
      </span>
      <motion.div
        className="w-px h-8 bg-gradient-to-b from-[#C9A96E]/40 to-transparent"
        animate={{ scaleY: [0, 1, 0], originY: 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      <HeroBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full pb-24"
      >
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-3 mb-2"
        >
          <span className="h-px w-10 bg-[#C9A96E]/40" />
          <span className="text-[#C9A96E] text-[0.65rem] sm:text-[0.7rem] uppercase tracking-[0.3em] font-medium">
            {t.eyebrow}
          </span>
          <span className="h-px w-10 bg-[#C9A96E]/40" />
        </motion.div>

        {/* Ornament */}
        <motion.div variants={fadeIn}>
          <OrnamentLine />
        </motion.div>

        {/* Clinic name */}
        <motion.h1
          variants={fadeUp}
          className="font-display font-light text-white leading-[1.08] tracking-tight mb-5"
          style={{ fontSize: "clamp(2.6rem, 7.5vw, 6rem)" }}
        >
          {t.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="text-[#C9A96E]/75 text-xs sm:text-sm uppercase tracking-[0.28em] font-medium mb-5"
        >
          {t.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="text-white/35 text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-10"
        >
          {t.description}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <BookButton label={t.bookBtn} />
          <ExploreButton label={t.exploreBtn} />
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeUp}>
          <StatsStrip stats={t.stats} />
        </motion.div>
      </motion.div>

      <ScrollIndicator label={t.scrollLabel} />
    </section>
  );
}
