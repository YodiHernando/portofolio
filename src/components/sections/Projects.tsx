"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    number: "01",
    title: { en: "Meridian Commerce", id: "Meridian Commerce" },
    description: {
      en: "A composable storefront with real-time inventory, fast search, and a frictionless checkout flow.",
      id: "Storefront modular dengan inventori real-time, pencarian cepat, dan alur checkout tanpa hambatan.",
    },
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    accent: "from-blue-500/20 to-cyan-500/5",
  },
  {
    number: "02",
    title: { en: "Northstar Analytics", id: "Northstar Analytics" },
    description: {
      en: "A collaborative analytics workspace that turns complex product data into clear decisions.",
      id: "Ruang kerja analitik kolaboratif yang mengubah data produk kompleks menjadi keputusan yang jelas.",
    },
    tech: ["React", "Node.js", "Redis"],
    accent: "from-violet-500/20 to-fuchsia-500/5",
  },
  {
    number: "03",
    title: { en: "Orbit Finance", id: "Orbit Finance" },
    description: {
      en: "A personal finance dashboard for planning budgets, tracking goals, and understanding spending.",
      id: "Dasbor keuangan pribadi untuk merencanakan anggaran, melacak target, dan memahami pengeluaran.",
    },
    tech: ["Next.js", "Python", "MongoDB"],
    accent: "from-emerald-500/20 to-blue-500/5",
  },
  {
    number: "04",
    title: { en: "Atlas Workspace", id: "Atlas Workspace" },
    description: {
      en: "A calm project hub where distributed teams plan, write, and ship work together.",
      id: "Pusat proyek yang tenang untuk tim terdistribusi dalam merencanakan, menulis, dan merilis karya.",
    },
    tech: ["React", "Express", "Docker"],
    accent: "from-orange-500/20 to-violet-500/5",
  },
  {
    number: "05",
    title: { en: "Pulse Health", id: "Pulse Health" },
    description: {
      en: "A secure patient experience for appointments, health records, and care-team messaging.",
      id: "Pengalaman pasien yang aman untuk janji temu, rekam kesehatan, dan pesan dengan tim perawatan.",
    },
    tech: ["TypeScript", "REST API", "PostgreSQL"],
    accent: "from-rose-500/20 to-blue-500/5",
  },
  {
    number: "06",
    title: { en: "Frame Studio", id: "Frame Studio" },
    description: {
      en: "A polished portfolio builder helping independent creatives publish their work in minutes.",
      id: "Pembuat portofolio yang matang untuk membantu kreator independen menerbitkan karya dalam hitungan menit.",
    },
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    accent: "from-cyan-500/20 to-violet-500/5",
  },
] as const;

export function Projects() {
  const { pick } = useLanguage();

  return (
    <section id="projects" className="border-t border-white/[0.06] bg-zinc-950/35">
      <div className="section-shell section-spacing">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={pick({ en: "Learning projects", id: "Proyek belajar" })}
            title={pick({ en: "Ideas explored through practice.", id: "Ide yang dieksplorasi lewat latihan." })}
            description={pick({
              en: "A collection of fictional product concepts I use to explore design and web-development ideas while learning.",
              id: "Kumpulan konsep produk fiktif yang saya gunakan untuk mengeksplorasi ide desain dan pengembangan web sambil belajar.",
            })}
          />
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-blue-400"
          >
            {pick({ en: "Explore all on GitHub", id: "Jelajahi semua di GitHub" })}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.015 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: (index % 3) * 0.06 }}
              className="group"
            >
              <Card className="h-full overflow-hidden border-zinc-800/80 bg-[#101012] shadow-xl transition-colors group-hover:border-blue-500/30">
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-800">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px] transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-semibold tracking-[-0.08em] text-white/[0.08] transition duration-500 group-hover:scale-110 group-hover:text-white/[0.13]">
                      {project.number}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-zinc-950/0 transition duration-300 group-hover:bg-zinc-950/35" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1 text-[11px] font-medium tracking-widest text-zinc-300 backdrop-blur">
                    {pick({ en: "CONCEPT", id: "KONSEP" })} {project.number}
                  </span>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-white transition group-hover:text-blue-300">
                    {pick(project.title)}
                  </h3>
                  <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-zinc-400">
                    {pick(project.description)}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="rounded-full border-zinc-700/70 px-2.5 py-1 font-normal text-zinc-400">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
