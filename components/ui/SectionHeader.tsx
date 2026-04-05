"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isCenter = align === "center";

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={`${isCenter ? "text-center" : "text-left"} ${className}`}
    >
      {/* Eyebrow */}
      <motion.div
        variants={variants}
        className={`flex items-center gap-3 mb-4 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-[#C9A96E]/40" />
        <span className="text-[#C9A96E] text-[0.65rem] uppercase tracking-[0.28em] font-medium">
          {eyebrow}
        </span>
        <span className="h-px w-8 bg-[#C9A96E]/40" />
      </motion.div>

      {/* Title */}
      <motion.h2
        variants={variants}
        className="font-display font-light text-white leading-tight mb-4"
        style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
      >
        {title}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          variants={variants}
          className={`text-white/40 text-sm sm:text-base leading-relaxed ${
            isCenter ? "max-w-lg mx-auto" : "max-w-lg"
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
