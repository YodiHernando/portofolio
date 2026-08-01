"use client";

import { motion } from "framer-motion";
import { ArrowUp, Code2, GitFork as Github, Link2 as Linkedin, Mail } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";

const footerLinks = [
  { href: "#about", en: "About", id: "Tentang" },
  { href: "#skills", en: "Skills", id: "Keahlian" },
  { href: "#projects", en: "Projects", id: "Proyek" },
  { href: "#contact", en: "Contact", id: "Kontak" },
] as const;

export function Footer() {
  const { language, pick } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#070709]">
      <div className="section-shell py-10">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <a href="#home" className="flex items-center gap-2 font-semibold text-white">
            <span className="flex size-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400"><Code2 className="size-[18px]" /></span>
            {PROFILE.firstName}<span className="-ml-2 text-blue-400">.</span>dev
          </a>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-zinc-500 transition hover:text-white">
                {link[language]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {[
              { href: PROFILE.githubUrl, label: "GitHub", Icon: Github },
              { href: PROFILE.linkedinUrl, label: "LinkedIn", Icon: Linkedin },
              { href: `mailto:${PROFILE.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <motion.a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" whileHover={{ y: -2, scale: 1.05 }} className="flex size-9 items-center justify-center rounded-full border border-zinc-800 text-zinc-500 transition hover:border-blue-500/30 hover:text-blue-400" aria-label={label}>
                <Icon className="size-4" />
              </motion.a>
            ))}
          </div>
        </div>
        <Separator className="my-8 bg-zinc-900" />
        <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-zinc-600 sm:flex-row sm:text-left">
          <p>© {year} {PROFILE.name}. {pick({ en: "All rights reserved.", id: "Hak cipta dilindungi." })}</p>
          <p>{pick({ en: "Designed & built while learning in Batam.", id: "Dirancang & dibangun sambil belajar di Batam." })}</p>
          <motion.a href="#home" whileHover={{ y: -2 }} className="inline-flex items-center gap-1.5 text-zinc-500 transition hover:text-blue-400">
            {pick({ en: "Back to top", id: "Kembali ke atas" })} <ArrowUp className="size-3.5" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
