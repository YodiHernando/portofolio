"use client";

import { useState } from "react";
import { Code2, Menu } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { href: "#about", en: "About", id: "Tentang" },
  { href: "#skills", en: "Skills", id: "Keahlian" },
  { href: "#projects", en: "Projects", id: "Proyek" },
  { href: "#contact", en: "Contact", id: "Kontak" },
] as const;

export function Navbar() {
  const { language, pick, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#0e100f]/85 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
          aria-label={pick({ en: "Home", id: "Beranda" })}
        >
          <span className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors duration-200 hover:border-[#33E092]/40 hover:text-[#bff4da]">
            <Code2 className="size-[16px]" />
          </span>
          <span>
            {PROFILE.firstName}<span className="text-zinc-400">.</span>dev
          </span>
        </a>

        <nav className="hidden lg:flex">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                {item[language]}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="rounded border border-[#27272A] bg-zinc-950 px-2.5 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
            aria-label={pick({ en: "Switch language", id: "Ganti bahasa" })}
          >
            {language === "en" ? "ID" : "EN"}
          </button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="rounded border border-[#27272A] p-2 text-zinc-300 lg:hidden"
                aria-label={pick({ en: "Open menu", id: "Buka menu" })}
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent className="border-[#27272A] bg-zinc-950">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-left text-white">
                  <Code2 className="size-5" /> {PROFILE.brand}
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-10 flex flex-col gap-1">
                  {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded border border-transparent px-4 py-3 text-base text-zinc-300 transition-colors hover:border-[#27272A] hover:bg-zinc-900 hover:text-white"
                  >
                    {item[language]}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
