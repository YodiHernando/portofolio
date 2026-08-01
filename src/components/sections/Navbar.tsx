"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Languages, Menu } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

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
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#09090b]/80 shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl"
    >
        <div className="section-shell flex h-16 items-center justify-between sm:h-[72px]">
          <a
            href="#home"
            className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-white"
            aria-label={pick({ en: "Home", id: "Beranda" })}
          >
            <span className="flex size-9 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400 transition group-hover:border-blue-400/50 group-hover:shadow-glow">
              <Code2 className="size-[18px]" />
            </span>
            <span>{PROFILE.firstName}<span className="text-blue-400">.</span>dev</span>
          </a>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-1">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <a
                    href={item.href}
                    className="relative block rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-blue-500 after:transition-transform hover:after:scale-x-100"
                  >
                    {item[language]}
                  </a>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="rounded-full border border-zinc-800 bg-zinc-900/70 px-3 text-zinc-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300"
              aria-label={pick({ en: "Switch language", id: "Ganti bahasa" })}
            >
              <Languages className="size-4" />
              <span className="font-semibold">{language === "en" ? "ID" : "EN"}</span>
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-zinc-800 text-zinc-300 lg:hidden"
                  aria-label={pick({ en: "Open menu", id: "Buka menu" })}
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="border-zinc-800 bg-[#0c0c0f]/95 backdrop-blur-xl">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-left text-white">
                    <Code2 className="size-5 text-blue-400" /> {PROFILE.brand}
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-10 flex flex-col gap-2">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="rounded-xl border border-transparent px-4 py-3 text-lg text-zinc-300 transition hover:border-blue-500/20 hover:bg-blue-500/10 hover:text-white"
                    >
                      {item[language]}
                    </motion.a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
    </motion.header>
  );
}
