"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { clinicConfig } from "@/clinic.config";

// ─── Shared variants ──────────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};

const headerStagger: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

// ─── Count-up stat ────────────────────────────────────────────────────────────

function CountUpStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start   = performance.now();
    const duration = 1800;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <div ref={ref} className="py-10 text-center">
      <p className="font-display font-light text-white text-3xl sm:text-4xl mb-2 tabular-nums">
        {display.toLocaleString()}{suffix}
      </p>
      <p className="text-white/30 text-[0.65rem] uppercase tracking-widest">{label}</p>
    </div>
  );
}

// ─── Slide-in block (alternating direction) ───────────────────────────────────

function SlideBlock({
  children,
  direction,
  delay = 0,
}: {
  children: React.ReactNode;
  direction: "left" | "right";
  delay?: number;
}) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: direction === "left" ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Team card ────────────────────────────────────────────────────────────────

function TeamCard({
  member,
  index,
}: {
  member: (typeof clinicConfig.team)[number];
  index: number;
}) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
      className="group p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] text-center hover:border-[#C9A96E]/25 transition-colors duration-300"
    >
      <div
        className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-lg font-medium text-white bg-gradient-to-br ${member.gradient}`}
      >
        {member.initials}
      </div>
      <h3 className="text-white text-sm font-medium mb-1">{member.name}</h3>
      <p className="text-[#C9A96E] text-[0.65rem] uppercase tracking-widest mb-3">{member.role}</p>
      <p className="text-white/35 text-xs leading-relaxed">{member.bio}</p>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const teamRef      = useRef(null);
  const teamInView   = useInView(teamRef, { once: true, margin: "-60px" });
  const statsRef     = useRef(null);
  const statsInView  = useInView(statsRef, { once: true, margin: "-60px" });
  const locRef       = useRef(null);
  const locInView    = useInView(locRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen bg-[#0B0B14] pt-28 pb-24 px-6">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 30% 20%, rgba(201,169,110,0.04) 0%, transparent 55%)" }}
        aria-hidden
      />

      <div className="relative max-w-5xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          ref={headerRef}
          variants={headerStagger}
          initial="hidden"
          animate={headerInView ? "show" : "hidden"}
          className="mb-20 text-center"
        >
          <motion.p variants={fadeUp} className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.3em] font-medium mb-4">
            Our Story
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A96E]/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/50" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A96E]/40" />
          </motion.div>
          <motion.h1 variants={fadeUp} className="font-display font-light text-white text-4xl sm:text-5xl mb-6">
            About Us
          </motion.h1>
          <motion.p variants={fadeUp} className="text-white/45 max-w-2xl mx-auto leading-relaxed">
            {clinicConfig.description} Our team of certified practitioners combines medical expertise
            with a passion for aesthetics to deliver transformative results in a welcoming environment.
          </motion.p>
        </motion.div>

        {/* ── Mission / Approach (alternating slide) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <SlideBlock direction="left" delay={0}>
            <div className="h-full p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
              <div className="w-10 h-10 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center mb-5">
                <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-white font-medium text-lg mb-3">Our Mission</h2>
              <p className="text-white/40 text-sm leading-relaxed">
                To deliver transformative aesthetic results through evidence-based treatments, in an environment
                where every client feels seen, safe, and celebrated. We believe beauty is deeply personal — and
                our care reflects that.
              </p>
            </div>
          </SlideBlock>

          <SlideBlock direction="right" delay={0.08}>
            <div className="h-full p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
              <div className="w-10 h-10 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/20 flex items-center justify-center mb-5">
                <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
                  <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h2 className="text-white font-medium text-lg mb-3">Our Approach</h2>
              <p className="text-white/40 text-sm leading-relaxed">
                Every treatment plan begins with a detailed consultation. We combine advanced medical technology
                with artistry — always prioritising natural-looking outcomes that enhance, never alter, who you are.
              </p>
            </div>
          </SlideBlock>
        </div>

        {/* ── Stats with count-up ── */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-3 gap-0 mb-20 border border-white/[0.07] rounded-2xl overflow-hidden"
        >
          {[
            { value: 1200, suffix: "+", label: "Happy Clients" },
            { value: 98,   suffix: "%", label: "Satisfaction Rate" },
            { value: 15,   suffix: "+", label: "Treatments Offered" },
          ].map((stat, i) => (
            <div key={stat.label} className={`bg-white/[0.02] ${i !== 0 ? "border-l border-white/[0.07]" : ""}`}>
              <CountUpStat value={stat.value} suffix={stat.suffix} label={stat.label} />
            </div>
          ))}
        </motion.div>

        {/* ── Team ── */}
        <div className="mb-20">
          <motion.div
            ref={teamRef}
            initial={{ opacity: 0, y: 28 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <p className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.3em] font-medium mb-3">
              The People Behind Your Care
            </p>
            <h2 className="font-display font-light text-white text-3xl">Meet Our Team</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {clinicConfig.team.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>

        {/* ── Alternating values list ── */}
        <div className="mb-20 space-y-5">
          {[
            { title: "Precision", body: "Every treatment is planned with surgical exactness — dosage, placement, depth, and timing all calibrated to your unique anatomy." },
            { title: "Safety First", body: "We use only FDA-cleared devices and evidence-based protocols. Our team undergoes continuous training to maintain the highest clinical standards." },
            { title: "Natural Results", body: "Our aesthetic philosophy is simple: you should look like the best version of yourself, never altered. We work with your features, not against them." },
          ].map((item, i) => (
            <SlideBlock key={item.title} direction={i % 2 === 0 ? "left" : "right"} delay={0}>
              <div className="p-7 rounded-2xl border border-white/[0.07] bg-white/[0.02] flex gap-6 items-start">
                <span className="text-[#C9A96E] text-xl mt-0.5 flex-shrink-0">0{i + 1}</span>
                <div>
                  <h3 className="text-white font-medium mb-2">{item.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            </SlideBlock>
          ))}
        </div>

        {/* ── Location ── */}
        <motion.div
          ref={locRef}
          initial={{ opacity: 0, y: 28 }}
          animate={locInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center border-t border-white/[0.06] pt-16"
        >
          <p className="text-white/30 text-[0.65rem] uppercase tracking-widest mb-2">Find Us</p>
          <h2 className="font-display font-light text-white text-2xl mb-4">Beverly Hills, California</h2>
          <p className="text-white/40 text-sm">
            {clinicConfig.contact.address.street}, {clinicConfig.contact.address.city},{" "}
            {clinicConfig.contact.address.state} {clinicConfig.contact.address.zip}
          </p>
        </motion.div>

      </div>
    </div>
  );
}
