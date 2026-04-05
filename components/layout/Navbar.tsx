"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clinicConfig } from "@/clinic.config";
import { useLanguage } from "@/context/LanguageContext";
import { useChat } from "@/context/ChatContext";
import { translations } from "@/lib/i18n";

// ─── Language toggle ──────────────────────────────────────────────────────────

function LangToggle({ scrolled }: { scrolled: boolean }) {
  const { lang, toggle } = useLanguage();

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${lang === "en" ? "Turkish" : "English"}`}
      className={`relative flex items-center rounded-full text-[0.65rem] font-semibold tracking-widest uppercase transition-all duration-300 overflow-hidden border ${
        scrolled
          ? "border-stone-200 bg-stone-50 text-stone-500"
          : "border-white/15 bg-white/5 text-white/60"
      }`}
      style={{ height: 28 }}
    >
      {/* Sliding active pill */}
      <motion.span
        layout
        layoutId="lang-pill"
        className={`absolute top-0.5 bottom-0.5 rounded-full transition-colors duration-300 ${
          scrolled ? "bg-stone-900" : "bg-[#C9A96E]"
        }`}
        style={{ width: "calc(50% - 4px)" }}
        animate={{ x: lang === "en" ? 3 : "calc(100% + 5px)" }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
      <span
        className={`relative z-10 px-3 py-0.5 transition-colors duration-200 ${
          lang === "en"
            ? scrolled
              ? "text-white"
              : "text-[#0B0B14]"
            : scrolled
            ? "text-stone-400"
            : "text-white/50"
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 px-3 py-0.5 transition-colors duration-200 ${
          lang === "tr"
            ? scrolled
              ? "text-white"
              : "text-[#0B0B14]"
            : scrolled
            ? "text-stone-400"
            : "text-white/50"
        }`}
      >
        TR
      </span>
    </button>
  );
}

// ─── Hamburger icon ───────────────────────────────────────────────────────────

function Hamburger({
  open,
  scrolled,
}: {
  open: boolean;
  scrolled: boolean;
}) {
  const color = scrolled ? "bg-stone-700" : "bg-white";
  return (
    <div className="flex flex-col justify-center gap-[5px] w-5">
      <motion.span
        className={`block h-px rounded-full origin-center ${color}`}
        animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className={`block h-px rounded-full ${color}`}
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.span
        className={`block h-px rounded-full origin-center ${color}`}
        animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang } = useLanguage();
  const { open: openChat } = useChat();
  const t = translations[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.home, href: "/" },
    { label: t.services, href: "/services" },
    { label: t.about, href: "/about" },
    { label: t.blog, href: "/blog" },
    { label: t.contact, href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          className={`font-display font-medium text-base tracking-wide transition-colors duration-300 ${
            scrolled ? "text-stone-900" : "text-white"
          }`}
        >
          {clinicConfig.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7 text-[0.8rem]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`tracking-wide transition-colors duration-300 hover:opacity-100 ${
                  scrolled
                    ? "text-stone-500 hover:text-stone-900"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="hidden md:flex items-center gap-3">
          <LangToggle scrolled={scrolled} />
          <button
            onClick={openChat}
            className={`inline-flex items-center px-4 py-2 rounded-full text-[0.75rem] font-medium tracking-wide transition-all duration-300 ${
              scrolled
                ? "bg-stone-900 text-white hover:bg-stone-700"
                : "bg-[#C9A96E] text-[#0B0B14] hover:bg-[#d4b47c]"
            }`}
          >
            {t.book}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <LangToggle scrolled={scrolled} />
          <button
            className="p-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <Hamburger open={menuOpen} scrolled={scrolled} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden md:hidden bg-[#0B0B14] border-t border-white/[0.06]"
          >
            <div className="px-6 py-5 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="block py-2.5 text-white/70 hover:text-white text-sm tracking-wide transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-3">
                <button
                  className="w-full text-center py-3 rounded-full text-sm font-medium bg-[#C9A96E] text-[#0B0B14] hover:bg-[#d4b47c] transition-colors"
                  onClick={() => { setMenuOpen(false); openChat(); }}
                >
                  {t.book}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
