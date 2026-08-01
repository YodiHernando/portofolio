"use client";

import { motion } from "framer-motion";
import { BookOpen, GitFork as Github, GraduationCap, MapPin, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { pick } = useLanguage();

  return (
    <section id="about" className="border-t border-white/[0.06] bg-zinc-950/35">
      <div className="section-shell section-spacing">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-5 -z-10 rounded-[2.2rem] bg-gradient-to-br from-blue-500/15 via-transparent to-violet-500/15 blur-2xl" />
            <div className="gradient-border overflow-hidden rounded-[2rem] bg-zinc-900 p-2 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-zinc-800">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(59,130,246,0.3),transparent_32%),radial-gradient(circle_at_80%_78%,rgba(139,92,246,0.28),transparent_34%),linear-gradient(145deg,#18181b,#09090b)]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:38px_38px]" />
                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-[43%] flex size-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2.25rem] border border-white/10 bg-white/[0.045] text-6xl font-semibold tracking-[-0.08em] text-white shadow-2xl backdrop-blur-md"
                >
                  YH
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-950/70 p-4 backdrop-blur-xl">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                    <Terminal className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{PROFILE.name}</p>
                    <p className="text-xs text-zinc-400">
                      {pick({ en: "Information Systems student", id: "Mahasiswa Sistem Informasi" })}
                    </p>
                  </div>
                  <span className="ml-auto size-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading
              eyebrow={pick({ en: "About me", id: "Tentang saya" })}
              title={pick({
                en: "Learning seriously, one project at a time.",
                id: "Belajar dengan serius, satu proyek demi satu.",
              })}
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-7 space-y-5 text-pretty leading-7 text-zinc-400"
            >
              <p>
                {pick({
                  en: `I’m ${PROFILE.name}, an ${PROFILE.age}-year-old Information Systems student based in Batam. Before college, I studied Software and Game Development (PPLG) at vocational high school, where I first became interested in programming and web development.`,
                  id: `Saya ${PROFILE.name}, mahasiswa Sistem Informasi berusia ${PROFILE.age} tahun yang berdomisili di Batam. Sebelum kuliah, saya menempuh jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) di SMK, tempat saya mulai tertarik pada pemrograman dan pengembangan web.`,
                })}
              </p>
              <p>
                {pick({
                  en: "This portfolio is a personal space to experiment, document my progress, and share what I build while learning. I’m still exploring the areas I want to study more deeply, so I value curiosity, consistency, and honest progress over big claims.",
                  id: "Portofolio ini adalah ruang pribadi untuk bereksperimen, mencatat perkembangan, dan membagikan hal-hal yang saya bangun sambil belajar. Saya masih mengeksplorasi bidang yang ingin saya dalami, jadi saya lebih menghargai rasa ingin tahu, konsistensi, dan perkembangan yang jujur daripada klaim besar.",
                })}
              </p>
            </motion.div>

            <Separator className="my-8 bg-zinc-800/80" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid gap-3 sm:grid-cols-3"
            >
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-4">
                <GraduationCap className="size-5 text-blue-400" />
                <p className="mt-3 text-sm font-medium text-white">PPLG</p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {pick({ en: "Vocational school background", id: "Latar belakang SMK" })}
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-4">
                <BookOpen className="size-5 text-violet-400" />
                <p className="mt-3 text-sm font-medium text-white">
                  {pick({ en: "Information Systems", id: "Sistem Informasi" })}
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {pick({ en: "Current field of study", id: "Jurusan saat ini" })}
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/45 p-4">
                <MapPin className="size-5 text-emerald-400" />
                <p className="mt-3 text-sm font-medium text-white">
                  {PROFILE.location}
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {pick({ en: "Home base", id: "Domisili" })}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-9"
            >
              <motion.div className="inline-block" whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.98 }}>
                <Button asChild className="h-11 rounded-full bg-white px-5 text-zinc-950 hover:bg-blue-50">
                  <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                    <Github className="size-4" />
                    {pick({ en: "Explore my GitHub", id: "Lihat GitHub saya" })}
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
