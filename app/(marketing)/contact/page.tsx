"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { clinicConfig } from "@/clinic.config";

// ─── Variants ─────────────────────────────────────────────────────────────────

const headerStagger: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

// ─── Animated contact card ────────────────────────────────────────────────────

function ContactCard({
  index,
  icon,
  label,
  children,
}: {
  index: number;
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.22 } }}
      className="p-7 rounded-2xl border border-white/[0.07] bg-white/[0.02] text-center hover:border-[#C9A96E]/25 transition-colors duration-300"
    >
      <div className="w-10 h-10 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <p className="text-white/30 text-[0.6rem] uppercase tracking-widest mb-3">{label}</p>
      {children}
    </motion.div>
  );
}

// ─── Hours row ────────────────────────────────────────────────────────────────

function HoursRow({ day, hours, index }: { day: string; hours: string; index: number }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      className="flex justify-between items-center border-b border-white/[0.05] pb-3 last:border-0 last:pb-0"
    >
      <span className="text-white/50 text-sm capitalize">{day}</span>
      <span className={`text-sm ${hours === "Closed" ? "text-white/25" : "text-white"}`}>{hours}</span>
    </motion.div>
  );
}

// ─── Pulsing book button ──────────────────────────────────────────────────────

function BookButton() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative inline-flex"
    >
      {/* Pulse rings */}
      <motion.span
        className="absolute inset-0 rounded-full border border-[#C9A96E]/40 pointer-events-none"
        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        aria-hidden
      />
      <motion.span
        className="absolute inset-0 rounded-full border border-[#C9A96E]/20 pointer-events-none"
        animate={{ scale: [1, 1.85], opacity: [0.3, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
        aria-hidden
      />
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide text-[#0B0B14] transition-colors duration-300"
        style={{ background: "#C9A96E" }}
      >
        Book a Consultation
        <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
          <path d="M2 7h10M8 3l4 4-4 4" />
        </svg>
      </motion.button>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const { address, phone, email } = clinicConfig.contact;
  const { social } = clinicConfig;

  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const hoursRef     = useRef(null);
  const hoursInView  = useInView(hoursRef, { once: true, margin: "-60px" });
  const socialRef    = useRef(null);
  const socialInView = useInView(socialRef, { once: true, margin: "-60px" });
  const mapRef       = useRef(null);
  const mapInView    = useInView(mapRef, { once: true, margin: "-60px" });
  const ctaRef       = useRef(null);
  const ctaInView    = useInView(ctaRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen bg-[#0B0B14] pt-28 pb-24 px-6">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,169,110,0.05) 0%, transparent 55%)" }}
        aria-hidden
      />

      <div className="relative max-w-5xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          ref={headerRef}
          variants={headerStagger}
          initial="hidden"
          animate={headerInView ? "show" : "hidden"}
          className="mb-16 text-center"
        >
          <motion.p variants={fadeUp} className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.3em] font-medium mb-4">
            Get In Touch
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A96E]/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/50" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A96E]/40" />
          </motion.div>
          <motion.h1 variants={fadeUp} className="font-display font-light text-white text-4xl sm:text-5xl mb-5">
            Contact Us
          </motion.h1>
          <motion.p variants={fadeUp} className="text-white/40 max-w-xl mx-auto leading-relaxed">
            We&apos;d love to hear from you. Reach out to book a consultation or ask us anything.
          </motion.p>
        </motion.div>

        {/* ── Contact cards (staggered bottom-up) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          <ContactCard
            index={0}
            label="Address"
            icon={
              <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            }
          >
            <p className="text-white text-sm">{address.street}</p>
            <p className="text-white/50 text-sm">{address.city}, {address.state} {address.zip}</p>
          </ContactCard>

          <ContactCard
            index={1}
            label="Phone"
            icon={
              <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            }
          >
            <a href={`tel:${phone}`} className="text-white text-sm hover:text-[#C9A96E] transition-colors">{phone}</a>
          </ContactCard>

          <ContactCard
            index={2}
            label="Email"
            icon={
              <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            }
          >
            <a href={`mailto:${email}`} className="text-white text-sm hover:text-[#C9A96E] transition-colors">{email}</a>
          </ContactCard>
        </div>

        {/* ── Hours + Social ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">

          {/* Hours — rows animate in one by one */}
          <motion.div
            ref={hoursRef}
            initial={{ opacity: 0, y: 24 }}
            animate={hoursInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
          >
            <h2 className="text-white font-medium mb-6">Opening Hours</h2>
            <div className="space-y-3">
              {Object.entries(clinicConfig.hours).map(([day, hours], i) => (
                <HoursRow key={day} day={day} hours={hours} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            ref={socialRef}
            initial={{ opacity: 0, y: 24 }}
            animate={socialInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
          >
            <h2 className="text-white font-medium mb-6">Follow Us</h2>
            <div className="space-y-4 mb-8">
              {([
                { key: "instagram", label: "Instagram", href: social.instagram,
                  icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg> },
                { key: "facebook",  label: "Facebook",  href: social.facebook,
                  icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
                { key: "tiktok",    label: "TikTok",    href: social.tiktok,
                  icon: <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.74a4.85 4.85 0 01-1.01-.05z" /></svg> },
              ] as const).map(({ key, label, href, icon }, i) => (
                <motion.a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  animate={socialInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 text-white/50 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center group-hover:bg-[#C9A96E]/10 transition-colors">
                    {icon}
                  </div>
                  <span className="text-sm">{label}</span>
                </motion.a>
              ))}
            </div>
            <div className="pt-4 border-t border-white/[0.06]">
              <p className="text-white/30 text-xs leading-relaxed">
                For urgent enquiries outside opening hours, email us and we&apos;ll respond on the next business day.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Map placeholder ── */}
        <motion.div
          ref={mapRef}
          initial={{ opacity: 0, scaleY: 0.7, originY: 1 }}
          animate={mapInView ? { opacity: 1, scaleY: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl overflow-hidden border border-white/[0.07] h-56 flex items-center justify-center relative bg-[#0e1520] mb-16"
        >
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: "linear-gradient(rgba(201,169,110,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.5) 1px, transparent 1px)", backgroundSize: "40px 40px" }}
            aria-hidden
          />
          <div className="relative text-center">
            <motion.div
              className="w-8 h-8 rounded-full bg-[#C9A96E]/20 border border-[#C9A96E]/40 flex items-center justify-center mx-auto mb-3"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </motion.div>
            <p className="text-white/30 text-[0.65rem] uppercase tracking-widest">Interactive map coming soon</p>
          </div>
        </motion.div>

        {/* ── CTA with pulsing button ── */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 32 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center border-t border-white/[0.06] pt-16"
        >
          <p className="text-white/30 text-[0.65rem] uppercase tracking-widest mb-2">Ready to Begin?</p>
          <h2 className="font-display font-light text-white text-2xl sm:text-3xl mb-4">
            Start your transformation today
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto mb-10 leading-relaxed">
            Our team is ready to create a personalised plan that fits your goals and your schedule.
          </p>
          <BookButton />
        </motion.div>

      </div>
    </div>
  );
}
