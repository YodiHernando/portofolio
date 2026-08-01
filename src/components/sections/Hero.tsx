"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, GitFork as Github, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";

const particles = [
  { left: "8%", top: "22%", size: 4, delay: 0.1 },
  { left: "19%", top: "74%", size: 3, delay: 1.2 },
  { left: "34%", top: "13%", size: 5, delay: 0.7 },
  { left: "61%", top: "20%", size: 3, delay: 1.8 },
  { left: "73%", top: "67%", size: 5, delay: 0.4 },
  { left: "88%", top: "32%", size: 4, delay: 1.4 },
  { left: "93%", top: "79%", size: 3, delay: 2.1 },
];

export function Hero() {
  const { language, pick } = useLanguage();
  const headline = pick({
    en: "I learn by building things for the web.",
    id: "Saya belajar dengan membangun berbagai hal di web.",
  });
  const [typedHeadline, setTypedHeadline] = useState("");

  useEffect(() => {
    setTypedHeadline("");
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedHeadline(headline.slice(0, index));
      if (index >= headline.length) window.clearInterval(interval);
    }, 42);

    return () => window.clearInterval(interval);
  }, [headline, language]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14, delayChildren: 0.25 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden sm:min-h-[calc(100svh-4.5rem)]"
    >
      <div className="absolute inset-0 -z-20 bg-[#09090b]" />
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 size-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,rgba(59,130,246,0.13),transparent_28%,rgba(139,92,246,0.1),transparent_68%,rgba(59,130,246,0.13))] blur-3xl"
        animate={{ rotate: 360, scale: [0.96, 1.04, 0.96] }}
        transition={{
          rotate: { duration: 38, repeat: Infinity, ease: "linear" },
          scale: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        }}
      />
      <motion.div
        className="absolute left-[8%] top-[18%] -z-10 size-[28rem] rounded-full bg-blue-600/15 blur-[120px]"
        animate={{ x: [0, 70, -20, 0], y: [0, -40, 30, 0], scale: [1, 1.12, 0.94, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[8%] right-[5%] -z-10 size-[30rem] rounded-full bg-violet-600/15 blur-[130px]"
        animate={{ x: [0, -55, 20, 0], y: [0, 45, -25, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_45%,black,transparent)]" />
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-[46%] -z-10 h-px w-[min(78vw,62rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-400/35 to-transparent shadow-[0_0_24px_rgba(59,130,246,0.35)]"
        animate={{ opacity: [0.15, 0.55, 0.15], scaleX: [0.82, 1, 0.82] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute -z-10 rounded-full bg-blue-400"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ y: [0, -22, 0], opacity: [0.25, 0.85, 0.25] }}
          transition={{ duration: 4 + index * 0.35, delay: particle.delay, repeat: Infinity }}
        />
      ))}

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="section-shell py-24 text-center"
      >
        <motion.div variants={item} className="mb-7 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/[0.08] px-4 py-2 text-xs font-medium text-blue-300 shadow-glow">
            <Sparkles className="size-3.5" />
            {pick({
              en: "Learning, building, and open to connect",
              id: "Belajar, membangun, dan terbuka untuk terhubung",
            })}
          </div>
        </motion.div>

        <motion.p variants={item} className="mb-5 text-sm font-medium tracking-[0.2em] text-zinc-500 uppercase">
          {pick({
            en: `Information Systems student · ${PROFILE.location}`,
            id: `Mahasiswa Sistem Informasi · ${PROFILE.location}`,
          })}
        </motion.p>

        <motion.h1
          variants={item}
          className="mx-auto min-h-[3.5em] max-w-5xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:min-h-[2.3em] sm:text-6xl lg:text-8xl"
        >
          <span className="gradient-text">{typedHeadline}</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.75, repeat: Infinity, repeatType: "reverse" }}
            className="ml-1 inline-block h-[0.86em] w-[3px] translate-y-[0.06em] rounded-full bg-blue-400"
          />
        </motion.h1>

        <motion.p variants={item} className="mx-auto mt-2 max-w-2xl text-pretty text-base leading-7 text-zinc-400 sm:text-lg">
          {pick({
            en: `I’m ${PROFILE.age}, have a vocational background in PPLG, and am starting my Information Systems studies. This portfolio is where I document what I learn and build along the way.`,
            id: `Saya berusia ${PROFILE.age} tahun, memiliki latar belakang PPLG di SMK, dan baru memulai studi Sistem Informasi. Portofolio ini menjadi tempat saya mendokumentasikan hal-hal yang saya pelajari dan bangun.`,
          })}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <motion.div whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.98 }}>
            <Button asChild size="lg" className="h-12 rounded-full bg-blue-500 px-6 text-white shadow-glow transition hover:bg-blue-400 hover:shadow-[0_0_45px_rgba(59,130,246,0.45)]">
              <a href="#projects">
                {pick({ en: "View Learning Projects", id: "Lihat Proyek Belajar" })}
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.98 }}>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-zinc-700 bg-zinc-950/50 px-6 text-zinc-200 backdrop-blur hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white">
              <a href="#contact">
                {pick({ en: "Contact Me", id: "Hubungi Saya" })}
              </a>
            </Button>
          </motion.div>
          <motion.a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.08, rotate: -3 }}
            className="flex size-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950/50 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
            aria-label="GitHub"
          >
            <Github className="size-5" />
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { duration: 1.7, repeat: Infinity } }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-zinc-600 transition hover:text-blue-400"
        aria-label={pick({ en: "Scroll to about", id: "Gulir ke tentang" })}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  );
}
