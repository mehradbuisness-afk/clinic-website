import Link from "next/link";
import { clinicConfig } from "@/clinic.config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060609] border-t border-white/[0.04] py-10 px-5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <p className="font-display font-light text-white/30 text-sm tracking-wide">
          {clinicConfig.name}
        </p>

        {/* Links */}
        <nav className="flex items-center gap-6 text-[0.7rem] text-white/20 uppercase tracking-widest">
          {[
            ["/", "Home"],
            ["/services", "Services"],
            ["/about", "About"],
            ["/contact", "Contact"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-white/50 transition-colors">
              {label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-[0.65rem] text-white/15 tracking-wide">
          © {year} {clinicConfig.name}
        </p>
      </div>
    </footer>
  );
}
