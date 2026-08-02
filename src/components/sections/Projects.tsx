"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight, X as XIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "./SectionHeading";

const projects = [
  {
    number: "01",
    title: { en: "AniPulse", id: "AniPulse" },
    description: {
      en: "An anime & movie rating tracker that shows ratings per episode, powered by TMDB data.",
      id: "Pelacak rating anime & film per episode yang didukung data dari TMDB.",
    },
    tech: ["React 18", "Vite", "Tailwind CSS", "React Query", "Recharts"],
    accent: "from-blue-500/20 to-violet-500/5",
    githubUrl: "https://github.com/YodiHernando/AniPulse",
    liveUrl: "https://ani-pulse-chi.vercel.app/",
  },
  {
    number: "02",
    title: { en: "ZenManga", id: "ZenManga" },
    description: {
      en: "A manga discovery app to search by genre, connected directly to MangaDex via the Jikan API (MyAnimeList scraper).",
      id: "Aplikasi pencarian manga berdasarkan genre, terhubung langsung ke MangaDex lewat Jikan API.",
    },
    tech: ["React 18", "Vite", "Tailwind CSS", "Framer Motion", "Jikan API"],
    accent: "from-emerald-500/20 to-cyan-500/5",
    githubUrl: "https://github.com/YodiHernando/ZenManga",
    liveUrl: "https://zen-manga.vercel.app/",
  },
  {
    number: "03",
    title: { en: "Blanc", id: "Blanc" },
    description: {
      en: "A minimal task reminder app to add tasks, set deadlines, and stay on top of your schedule.",
      id: "Aplikasi pengingat tugas minimal untuk menambah tugas, mengatur deadline, dan tetap produktif.",
    },
    tech: ["React 18", "Vite", "Tailwind CSS", "Zustand", "Framer Motion"],
    accent: "from-zinc-400/20 to-blue-500/5",
    githubUrl: "https://github.com/YodiHernando/Blanc",
    liveUrl: "https://blanc-omega.vercel.app/",
  },
  {
    number: "04",
    title: { en: "Bidan Jejaring KC Batam", id: "Bidan Jejaring KC Batam" },
    description: {
      en: "A nearest midwife finder app that detects the user's current location and shows the closest available midwife.",
      id: "Aplikasi pencarian bidan terdekat yang mendeteksi lokasi pengguna dan menampilkan bidan terdekat.",
    },
    tech: ["Laravel 12", "MySQL", "Leaflet.js", "OpenStreetMap", "Tailwind CSS"],
    accent: "from-rose-500/20 to-orange-500/5",
    githubUrl: null,
    liveUrl: "https://bidanjejaringkcbatam.com/",
  },
];

function getScreenshotUrl(url: string | null): string {
  if (!url) return "";
  const encoded = encodeURIComponent(url);
  return `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url`;
}

interface ProjectModalProps {
  project: {
    number: string;
    title: { en: string; id: string; };
    description: { en: string; id: string; };
    tech: string[];
    githubUrl: string | null;
    liveUrl: string | null;
    screenshotUrl: string;
  };
  onClose: () => void;
}

function getTechBadgeColor(tech: string): string {
  const t = tech.toLowerCase();
  if (t.startsWith("laravel") || t.includes("api")) return "border-rose-500/40 text-rose-400";
  if (t.includes("mysql") || t.includes("sqlite") || t.includes("redis") || t.includes("mongodb") || t.includes("database")) return "border-orange-400/40 text-orange-400";
  if (t.includes("leaflet") || t.includes("openstreetmap") || t.includes("docker") || t.includes("git") || t.includes("tmdb") || t.includes("jikan")) return "border-zinc-500/40 text-zinc-400";
  return "border-blue-400/40 text-blue-400";
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { pick } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="overflow-hidden rounded-xl bg-zinc-900 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="max-h-[90vh] w-full max-w-3xl overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
          }}
          tabIndex={0}
        >
        <button
          onClick={onClose}
          className="absolute -right-3 -top-3 z-30 flex size-10 items-center justify-center rounded-lg border border-zinc-700/60 bg-zinc-800/90 p-2.5 text-zinc-400 backdrop-blur-md transition hover:bg-zinc-700 hover:text-white"
        >
          <XIcon className="size-4" />
        </button>

        <div className="relative w-full overflow-hidden bg-zinc-800 min-h-[320px]">
          <Image
            src={project.screenshotUrl}
            alt={`${pick(project.title)} screenshot`}
            fill
            className="object-cover"
            style={{ objectPosition: 'top' }}
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />
          {project.liveUrl && (
            <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Live
            </span>
          )}
        </div>
        <div className="absolute bottom-4 right-6 text-6xl md:text-7xl font-semibold tracking-[-0.08em] text-white/[0.07]">
          {project.number}
        </div>

        <div className="border-b border-white/[0.06]" />

        <div className="p-8 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            {pick(project.title)}
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">
            {pick(project.description)}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className={`rounded-full border px-2.5 py-1 font-normal text-xs ${getTechBadgeColor(tech)}`}
              >
                {tech}
              </Badge>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-700"
              >
                <FaGithub className="size-4" />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-700"
              >
                <ExternalLink className="size-4" />
                Live
              </a>
            )}
          </div>
        </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const { pick } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null);

  return (
    <section id="projects" className="border-t border-white/[0.06] bg-zinc-950/35">
      <div className="section-shell section-spacing">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={pick({ en: "Selected projects", id: "Proyek terpilih" })}
            title={pick({ en: "Ideas explored through practice.", id: "Ide yang dieksplorasi lewat latihan." })}
            description={pick({
              en: "A collection of real projects built to learn design, web development, and problem-solving.",
              id: "Kumpulan proyek nyata yang dibuat untuk belajar desain, pengembangan web, dan pemecahan masalah.",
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

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.015 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: (index % 2) * 0.06 }}
              className="group"
              onClick={() => setSelectedProject(project)}
            >
              <Card className="h-full cursor-pointer overflow-hidden border-zinc-800/80 bg-[#101012] shadow-xl transition-colors group-hover:border-blue-500/30">
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-800">
                  <Image
                    src={getScreenshotUrl(project.liveUrl)}
                    alt={`${pick(project.title)} preview`}
                    fill
                    className="object-cover"
                    style={{ objectPosition: 'top' }}
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    placeholder="empty"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px] transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-semibold tracking-[-0.08em] text-white/[0.08] transition duration-500 group-hover:scale-110 group-hover:text-white/[0.13]">
                      {project.number}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-zinc-950/0 transition duration-300 group-hover:bg-zinc-950/35" />
                </div>

                <CardContent className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-white transition group-hover:text-blue-300">
                    {pick(project.title)}
                  </h3>
                  <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-zinc-400">
                    {pick(project.description)}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge key={tech} variant="outline" className={`rounded-full border px-2.5 py-1 font-normal text-xs ${getTechBadgeColor(tech)}`}>
                {tech}
              </Badge>
            ))}
          </div>
          <div className="mt-auto flex gap-2 pt-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-1.5 rounded border border-zinc-700/70 bg-zinc-800/60 px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:border-blue-400 hover:bg-zinc-700/60 hover:text-blue-400"
              >
                <FaGithub className="size-3.5" />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-1.5 rounded border border-zinc-700/70 bg-zinc-800/60 px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:border-blue-400 hover:bg-zinc-700/60 hover:text-blue-400"
              >
                <ExternalLink className="size-3.5" />
                Live
              </a>
            )}
          </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={{
                ...selectedProject,
                screenshotUrl: getScreenshotUrl(selectedProject.liveUrl),
              } as ProjectModalProps["project"]}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
