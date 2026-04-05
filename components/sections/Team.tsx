"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { clinicConfig } from "@/clinic.config";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/i18n";
import SectionHeader from "@/components/ui/SectionHeader";

// ─── Team card ────────────────────────────────────────────────────────────────

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  initials: string;
  gradient: string;
  direction: "left" | "right";
  delay: number;
  bookLabel: string;
}

function TeamCard({
  name,
  role,
  bio,
  initials,
  gradient,
  direction,
  delay,
  bookLabel,
}: TeamCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const slideVariants: Variants = {
    hidden: {
      opacity: 0,
      x: direction === "left" ? -70 : 70,
    },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay },
    },
  };

  return (
    <motion.article
      ref={ref}
      variants={slideVariants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      whileHover={{
        y: -6,
        boxShadow:
          "0 0 0 1px rgba(201,169,110,0.3), 0 0 40px rgba(201,169,110,0.1), 0 24px 48px rgba(0,0,0,0.5)",
      }}
      transition={{ type: "spring", stiffness: 250, damping: 22 }}
      className="group relative flex flex-col rounded-2xl border border-white/[0.06] bg-[#0E0C18] overflow-hidden cursor-default"
    >
      {/* Avatar section */}
      <div className={`relative h-56 bg-gradient-to-br ${gradient} overflow-hidden`}>
        {/* Initials placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-display font-light text-5xl text-white/20 select-none"
            aria-hidden
          >
            {initials}
          </span>
        </div>

        {/* Subtle texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #C9A96E 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Gold shimmer line at bottom of avatar */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display font-medium text-white text-lg leading-snug mb-1">
          {name}
        </h3>
        <p className="text-[#C9A96E]/70 text-[0.7rem] uppercase tracking-widest mb-4">
          {role}
        </p>
        <p className="text-white/35 text-sm leading-relaxed flex-1">{bio}</p>

        {/* Book link */}
        <div className="mt-5 flex items-center gap-2 text-white/25 text-xs uppercase tracking-widest group-hover:text-[#C9A96E]/60 transition-colors duration-300">
          <span>{bookLabel}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1 inline-block">
            →
          </span>
        </div>
      </div>

      {/* Gold glow corner on hover */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(201,169,110,0.08) 0%, transparent 70%)",
        }}
      />
    </motion.article>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────

export default function Team() {
  const { lang } = useLanguage();
  const t = translations[lang].team;

  return (
    <section className="relative py-28 px-5 bg-[#0B0B14] overflow-hidden">
      {/* Divider line top */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"
        aria-hidden
      />

      {/* Background accent glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(139,94,82,0.05) 0%, transparent 65%)",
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {clinicConfig.team.map((member, i) => (
            <TeamCard
              key={member.id}
              name={member.name}
              role={member.role}
              bio={member.bio}
              initials={member.initials}
              gradient={member.gradient}
              direction={i % 2 === 0 ? "left" : "right"}
              delay={i * 0.08}
              bookLabel={t.bookWith}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
