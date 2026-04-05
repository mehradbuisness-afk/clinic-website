"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";

// ─── Gallery data ─────────────────────────────────────────────────────────────

const GRID_ITEMS = [
  {
    gradient: "from-[#1a1128] via-[#231730] to-[#0d0b14]",
    type: "after" as const,
    span: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-[4/3] lg:aspect-auto lg:min-h-[320px]",
    treatmentIndex: 0,
  },
  {
    gradient: "from-[#0f1a18] via-[#162420] to-[#0b1210]",
    type: "before" as const,
    span: "lg:col-span-1",
    aspect: "aspect-[3/4]",
    treatmentIndex: 1,
  },
  {
    gradient: "from-[#1a1215] via-[#22181c] to-[#110c0e]",
    type: "after" as const,
    span: "lg:col-span-1",
    aspect: "aspect-[3/4]",
    treatmentIndex: 2,
  },
  {
    gradient: "from-[#0e1320] via-[#141a2d] to-[#090c16]",
    type: "after" as const,
    span: "lg:col-span-1",
    aspect: "aspect-[4/3]",
    treatmentIndex: 3,
  },
  {
    gradient: "from-[#1c1310] via-[#251b15] to-[#120d0a]",
    type: "before" as const,
    span: "lg:col-span-1",
    aspect: "aspect-[4/3]",
    treatmentIndex: 4,
  },
  {
    gradient: "from-[#12181a] via-[#182025] to-[#0b1012]",
    type: "after" as const,
    span: "lg:col-span-2",
    aspect: "aspect-[16/7]",
    treatmentIndex: 5,
  },
] as const;

// ─── Single gallery item with curtain wipe ────────────────────────────────────

interface GalleryItemProps {
  gradient: string;
  type: "before" | "after";
  span: string;
  aspect: string;
  treatment: string;
  typeLabel: string;
  delay: number;
}

function GalleryItem({
  gradient,
  type,
  span,
  aspect,
  treatment,
  typeLabel,
  delay,
}: GalleryItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-xl group ${span} ${aspect}`}>
      {/* Placeholder "photo" — gradient mimicking a photo with subtle texture */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />

      {/* Inner glow to suggest depth */}
      <div className="absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(201,169,110,0.08) 0%, transparent 60%)" }}
      />

      {/* Subtle grid texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />

      {/* Photo label overlay (bottom-left) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
        <p className="text-white/70 text-[0.65rem] uppercase tracking-widest">{treatment}</p>
      </div>

      {/* Before/After badge */}
      <div
        className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[0.6rem] uppercase tracking-wider font-semibold ${
          type === "after"
            ? "bg-[#C9A96E]/20 text-[#C9A96E] border border-[#C9A96E]/30"
            : "bg-white/5 text-white/40 border border-white/10"
        }`}
      >
        {typeLabel}
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-[#C9A96E]/0 group-hover:bg-[#C9A96E]/[0.04] transition-colors duration-500" />

      {/* ── Curtain wipe reveal ── slides from right to left, revealing image */}
      <motion.div
        className="absolute inset-0 bg-[#0B0B14] origin-right"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: inView ? 0 : 1 }}
        transition={{
          duration: 1.0,
          delay,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "right" }}
      />
    </div>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────

export default function Gallery() {
  const { lang } = useLanguage();
  const t = translations[lang].gallery;

  return (
    <section className="relative py-28 px-5 bg-[#080810] overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/10 to-transparent"
        aria-hidden
      />

      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          className="mb-16"
        />

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-auto">
          {GRID_ITEMS.map((item, i) => (
            <GalleryItem
              key={i}
              gradient={item.gradient}
              type={item.type}
              span={item.span}
              aspect={item.aspect}
              treatment={t.treatments[item.treatmentIndex]}
              typeLabel={item.type === "after" ? t.afterLabel : t.beforeLabel}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          className="text-center text-white/20 text-xs mt-8 tracking-widest uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Placeholder images — real photography coming soon
        </motion.p>
      </div>
    </section>
  );
}
