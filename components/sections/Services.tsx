"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { clinicConfig } from "@/clinic.config";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";

// ─── Card ────────────────────────────────────────────────────────────────────

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

interface ServiceCardProps {
  icon: string;
  name: string;
  description: string;
  learnMore: string;
  index: number;
}

function ServiceCard({ icon, name, description, learnMore }: ServiceCardProps) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{
        y: -10,
        boxShadow: "0 0 40px rgba(201,169,110,0.12), 0 20px 40px rgba(0,0,0,0.4)",
        borderColor: "rgba(201,169,110,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative group flex flex-col p-8 rounded-2xl border border-white/[0.06] bg-[#0E0C18] cursor-default overflow-hidden"
    >
      {/* Subtle corner glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(circle at 20% 20%, rgba(201,169,110,0.06) 0%, transparent 60%)" }}
      />

      {/* Icon */}
      <div className="flex items-center justify-center w-12 h-12 rounded-xl border border-[#C9A96E]/20 bg-[#C9A96E]/5 mb-6 text-[#C9A96E] text-xl font-light select-none">
        {icon}
      </div>

      {/* Name */}
      <h3 className="font-display font-medium text-white text-lg mb-3 leading-snug">
        {name}
      </h3>

      {/* Description */}
      <p className="text-white/40 text-sm leading-relaxed flex-1">{description}</p>

      {/* Learn more link */}
      <div className="mt-6 flex items-center gap-2 text-[#C9A96E]/60 text-xs uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors duration-300">
        <span>{learnMore}</span>
        <motion.span
          className="inline-block"
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          →
        </motion.span>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/0 to-transparent group-hover:via-[#C9A96E]/30 transition-all duration-500" />
    </motion.article>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────

export default function Services() {
  const { lang } = useLanguage();
  const t = translations[lang].services;
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section className="relative py-28 px-5 bg-[#0B0B14] overflow-hidden">
      {/* Faint mid-section glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(201,169,110,0.04) 0%, transparent 65%)",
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

        <motion.div
          ref={gridRef}
          variants={containerVariants}
          initial="hidden"
          animate={gridInView ? "show" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {clinicConfig.services.map((service, i) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              name={service.name}
              description={service.description}
              learnMore={t.learnMore}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
