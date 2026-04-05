"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { clinicConfig } from "@/clinic.config";

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const headerContainer: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

// ─── Section header ───────────────────────────────────────────────────────────

function PageHeader() {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={headerContainer}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="mb-20 text-center"
    >
      <motion.p variants={fadeUp} className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.3em] font-medium mb-4">
        What We Offer
      </motion.p>
      <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-5">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A96E]/40" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/50" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A96E]/40" />
      </motion.div>
      <motion.h1 variants={fadeUp} className="font-display font-light text-white text-4xl sm:text-5xl mb-5">
        Our Services
      </motion.h1>
      <motion.p variants={fadeUp} className="text-white/40 max-w-xl mx-auto leading-relaxed">
        Explore the full range of aesthetic and beauty treatments we offer, each tailored to
        reveal your natural radiance.
      </motion.p>
    </motion.div>
  );
}

// ─── Service card with 3D flip entrance ──────────────────────────────────────

function ServiceCard({
  service,
  index,
}: {
  service: (typeof clinicConfig.services)[number];
  index: number;
}) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, rotateY: -90, z: -120 }}
      animate={inView ? { opacity: 1, rotateY: 0, z: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      style={{ transformPerspective: 900 }}
      whileHover={{ scale: 1.035, y: -4 }}
      className="group relative p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] cursor-default overflow-hidden transition-colors duration-300 hover:border-[#C9A96E]/35 hover:bg-white/[0.04]"
    >
      {/* Gold corner glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(201,169,110,0.09) 0%, transparent 65%)",
        }}
      />

      <span className="text-3xl mb-5 block">{service.icon}</span>
      <h2 className="text-base font-medium text-white mb-3">{service.name}</h2>
      <p className="text-white/45 text-sm leading-relaxed mb-6">{service.description}</p>

      <div className="flex items-center gap-1.5 text-[#C9A96E]/60 text-[0.7rem] uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors duration-300">
        <span>Learn more</span>
        <motion.svg
          className="w-3 h-3"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          animate={{ x: 0 }}
          whileHover={{ x: 3 }}
          aria-hidden
        >
          <path d="M2 6h8M6 2l4 4-4 4" />
        </motion.svg>
      </div>
    </motion.div>
  );
}

// ─── CTA strip ────────────────────────────────────────────────────────────────

function CtaStrip() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mt-24 text-center border-t border-white/[0.06] pt-16"
    >
      <p className="text-white/30 text-[0.65rem] uppercase tracking-widest mb-2">Ready to begin?</p>
      <h2 className="font-display font-light text-white text-2xl sm:text-3xl mb-6">
        Book a complimentary consultation
      </h2>
      <p className="text-white/40 text-sm max-w-md mx-auto mb-8 leading-relaxed">
        Our specialists will help you find the right treatment plan for your unique goals.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/30">
        <span>📍 {clinicConfig.contact.address.city}, {clinicConfig.contact.address.state}</span>
        <span>📞 {clinicConfig.contact.phone}</span>
        <span>✉️ {clinicConfig.contact.email}</span>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0B0B14] pt-28 pb-24 px-6">
      {/* Subtle background glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(201,169,110,0.05) 0%, transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto">
        <PageHeader />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clinicConfig.services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <CtaStrip />
      </div>
    </div>
  );
}
