"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { clinicConfig } from "@/clinic.config";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";

// ─── Shared reveal variant ────────────────────────────────────────────────────

function useFadeRise(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const variants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: "easeOut", delay },
    },
  };
  return { ref, inView, variants };
}

// ─── Social icon SVG paths ─────────────────────────────────────────────────

const SOCIAL_ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
};

// ─── Map placeholder ──────────────────────────────────────────────────────────

function MapPlaceholder({ label }: { label: string }) {
  const { ref, inView, variants } = useFadeRise(0.3);
  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="relative rounded-2xl overflow-hidden border border-white/[0.06] h-64 lg:h-full min-h-[260px] flex items-center justify-center"
    >
      {/* Map gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0e1520] via-[#121c28] to-[#0a1018]" />

      {/* Fake map grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,169,110,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Pin */}
      <div className="relative flex flex-col items-center gap-3 z-10">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <div className="w-10 h-10 rounded-full bg-[#C9A96E]/20 border border-[#C9A96E]/40 flex items-center justify-center">
            <svg className="w-4 h-4 fill-[#C9A96E]" viewBox="0 0 24 24" aria-hidden>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <div className="w-px h-4 bg-[#C9A96E]/40" />
          <div className="w-2 h-1 rounded-full bg-[#C9A96E]/20" />
        </motion.div>
        <p className="text-white/30 text-xs uppercase tracking-widest">{label}</p>
      </div>
    </motion.div>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;
  const { contact, hours, social } = clinicConfig;

  const infoRef = useRef<HTMLDivElement>(null);
  const infoInView = useInView(infoRef, { once: true, margin: "-60px" });

  const rowVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const hoursEntries = Object.entries(hours);

  return (
    <section className="relative py-28 px-5 bg-[#0B0B14] overflow-hidden">
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/12 to-transparent"
        aria-hidden
      />
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(201,169,110,0.04) 0%, transparent 65%)",
        }}
        aria-hidden
      />

      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* ── Left: Info ── */}
          <motion.div
            ref={infoRef}
            variants={rowVariants}
            initial="hidden"
            animate={infoInView ? "show" : "hidden"}
            className="space-y-8"
          >
            {/* Address */}
            <motion.div variants={itemVariants}>
              <p className="text-[#C9A96E]/70 text-[0.65rem] uppercase tracking-[0.28em] mb-3">
                {t.addressLabel}
              </p>
              <address className="not-italic text-white/55 text-sm leading-relaxed space-y-0.5">
                <p className="text-white/80">{contact.address.street}</p>
                <p>
                  {contact.address.city}, {contact.address.state}{" "}
                  {contact.address.zip}
                </p>
                <p className="mt-3">
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-white/50 hover:text-[#C9A96E] transition-colors"
                  >
                    {contact.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-white/50 hover:text-[#C9A96E] transition-colors"
                  >
                    {contact.email}
                  </a>
                </p>
              </address>
            </motion.div>

            {/* Hours */}
            <motion.div variants={itemVariants}>
              <p className="text-[#C9A96E]/70 text-[0.65rem] uppercase tracking-[0.28em] mb-3">
                {t.hoursLabel}
              </p>
              <div className="space-y-1.5">
                {hoursEntries.map(([day, time]) => (
                  <div
                    key={day}
                    className="flex justify-between text-sm border-b border-white/[0.04] pb-1.5"
                  >
                    <span className="capitalize text-white/45">{day}</span>
                    <span
                      className={
                        time === "Closed" ? "text-white/20" : "text-white/60"
                      }
                    >
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Social */}
            <motion.div variants={itemVariants}>
              <p className="text-[#C9A96E]/70 text-[0.65rem] uppercase tracking-[0.28em] mb-4">
                {t.followLabel}
              </p>
              <div className="flex gap-3">
                {(
                  [
                    ["instagram", social.instagram],
                    ["facebook", social.facebook],
                    ["tiktok", social.tiktok],
                  ] as const
                ).map(([name, href]) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    whileHover={{
                      scale: 1.1,
                      borderColor: "rgba(201,169,110,0.5)",
                      color: "#C9A96E",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-white/35 transition-colors"
                  >
                    {SOCIAL_ICONS[name]}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="pt-2">
              <motion.a
                href={clinicConfig.bookingUrl}
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(201,169,110,0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium tracking-wide text-[#0B0B14] transition-all"
                style={{ background: "#C9A96E" }}
              >
                {t.bookBtn}
                <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </motion.a>
              <p className="mt-3 text-white/25 text-xs">
                {t.orCall}{" "}
                <a href={`tel:${contact.phone}`} className="text-white/40 hover:text-[#C9A96E] transition-colors">
                  {contact.phone}
                </a>
              </p>
            </motion.div>
          </motion.div>

          {/* ── Right: Map ── */}
          <MapPlaceholder label={t.mapPlaceholder} />
        </div>
      </div>
    </section>
  );
}
