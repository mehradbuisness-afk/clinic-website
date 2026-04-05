"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { clinicConfig } from "@/clinic.config";

// ─── Articles data ────────────────────────────────────────────────────────────

const ARTICLES = [
  { icon: "✦", title: "The Science of Skin Renewal", excerpt: "How modern laser therapy triggers your skin's natural collagen production — and what to expect in the days after treatment.", category: "Laser Therapy", readTime: "5 min read" },
  { icon: "◈", title: "Botox Myths, Debunked", excerpt: "Separating fact from fiction: what neuromodulators actually do, how long results last, and who makes the best candidate.", category: "Botox & Fillers", readTime: "4 min read" },
  { icon: "◉", title: "Your First Consultation — What to Expect", excerpt: "A walkthrough of what happens when you visit us for the first time, from skin analysis to personalised treatment planning.", category: "Getting Started", readTime: "3 min read" },
  { icon: "◇", title: "Microneedling for All Skin Types", excerpt: "Everything you need to know about this versatile treatment — including how we customise depth and frequency for your skin.", category: "Microneedling", readTime: "6 min read" },
  { icon: "◎", title: "Post-Treatment Skincare Essentials", excerpt: "The products and habits that maximise your results and protect your skin between clinic visits.", category: "Skincare", readTime: "4 min read" },
  { icon: "⬡", title: "Body Contouring: A Realistic Guide", excerpt: "What body contouring can and cannot do — including the lifestyle factors that determine how long your results last.", category: "Body Contouring", readTime: "7 min read" },
];

// ─── Variants ─────────────────────────────────────────────────────────────────

const headerStagger: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

// ─── Article card ─────────────────────────────────────────────────────────────

function ArticleCard({
  article,
  index,
}: {
  article: (typeof ARTICLES)[number];
  index: number;
}) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -7, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group relative p-7 rounded-2xl border border-white/[0.07] bg-white/[0.02] cursor-default overflow-hidden"
    >
      {/* Gold border glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          boxShadow: "inset 0 0 0 1px rgba(201,169,110,0.3)",
          background: "radial-gradient(ellipse at top, rgba(201,169,110,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="flex items-center justify-between mb-5">
        <span className="text-[#C9A96E]/70 text-[0.6rem] uppercase tracking-widest border border-[#C9A96E]/20 bg-[#C9A96E]/5 px-2.5 py-1 rounded-full">
          {article.category}
        </span>
        <span className="text-white/20 text-[0.6rem]">{article.readTime}</span>
      </div>

      <p className="text-2xl mb-3 text-white/20">{article.icon}</p>
      <h2 className="text-white text-sm font-medium leading-snug mb-3">{article.title}</h2>
      <p className="text-white/35 text-xs leading-relaxed mb-5">{article.excerpt}</p>

      <div className="flex items-center gap-1.5 text-[#C9A96E]/50 text-[0.65rem] uppercase tracking-widest group-hover:text-[#C9A96E] transition-colors duration-300">
        <span>Read article</span>
        <motion.svg
          className="w-3 h-3"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          initial={{ x: 0 }}
          whileHover={{ x: 3 }}
          transition={{ duration: 0.2 }}
          aria-hidden
        >
          <path d="M2 6h8M6 2l4 4-4 4" />
        </motion.svg>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BlogPage() {
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const ctaRef       = useRef(null);
  const ctaInView    = useInView(ctaRef, { once: true, margin: "-60px" });
  const bannerRef    = useRef(null);
  const bannerInView = useInView(bannerRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen bg-[#0B0B14] pt-28 pb-24 px-6">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 70% 10%, rgba(201,169,110,0.04) 0%, transparent 55%)" }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          ref={headerRef}
          variants={headerStagger}
          initial="hidden"
          animate={headerInView ? "show" : "hidden"}
          className="mb-14 text-center"
        >
          <motion.p variants={fadeUp} className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.3em] font-medium mb-4">
            Insights &amp; Education
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A96E]/40" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/50" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A96E]/40" />
          </motion.div>
          <motion.h1 variants={fadeUp} className="font-display font-light text-white text-4xl sm:text-5xl mb-5">
            Journal
          </motion.h1>
          <motion.p variants={fadeUp} className="text-white/40 max-w-xl mx-auto leading-relaxed">
            Tips, insights, and news from our team of aesthetic and beauty experts.
          </motion.p>
        </motion.div>

        {/* ── Coming soon banner ── */}
        <motion.div
          ref={bannerRef}
          initial={{ opacity: 0, scaleX: 0.85 }}
          animate={bannerInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-12 px-6 py-4 rounded-xl border border-[#C9A96E]/20 bg-[#C9A96E]/5 text-center"
        >
          <p className="text-[#C9A96E]/70 text-xs uppercase tracking-widest">
            Coming Soon — Full articles launching shortly
          </p>
        </motion.div>

        {/* ── Article grid (cascade) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((article, i) => (
            <ArticleCard key={article.title} article={article} index={i} />
          ))}
        </div>

        {/* ── Newsletter CTA ── */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 40 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-24 text-center border-t border-white/[0.06] pt-16"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={ctaInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.3em] font-medium mb-4"
          >
            Stay Informed
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display font-light text-white text-2xl sm:text-3xl mb-4"
          >
            Expert advice, delivered to you
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={ctaInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-white/35 text-sm max-w-md mx-auto leading-relaxed"
          >
            Subscribe to our journal for seasonal skincare guides, new treatment announcements,
            and exclusive offers from the clinic.
          </motion.p>
        </motion.div>

      </div>
    </div>
  );
}
