"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork as GithubIcon } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { AnimatedEntry } from "../ui/AnimatedEntry";

const projects = [
  {
    number: "01",
    title: { en: "AniPulse", id: "AniPulse" },
    description: {
      en: "An anime and movie rating tracker. Shows ratings per episode with TMDB data.",
      id: "Pelacak rating anime dan film per episode dengan data TMDB.",
    },
    tech: ["React 18", "Vite", "Tailwind CSS", "React Query", "Recharts"],
    githubUrl: "https://github.com/YodiHernando/AniPulse",
    liveUrl: "https://ani-pulse-chi.vercel.app/",
  },
  {
    number: "02",
    title: { en: "ZenManga", id: "ZenManga" },
    description: {
      en: "Manga discovery via genre with direct MangaDex connection through Jikan API.",
      id: "Penemuan manga via genre dengan koneksi langsung ke MangaDex lewat Jikan API.",
    },
    tech: ["React 18", "Vite", "Tailwind CSS", "Framer Motion", "Jikan API"],
    githubUrl: "https://github.com/YodiHernando/ZenManga",
    liveUrl: "https://zen-manga.vercel.app/",
  },
  {
    number: "03",
    title: { en: "Blanc", id: "Blanc" },
    description: {
      en: "Minimal task reminder to add tasks, set deadlines, and stay organized.",
      id: "Aplikasi pengingat tugas minimal untuk mengatur deadline dan jadwal.",
    },
    tech: ["React 18", "Vite", "Tailwind CSS", "Zustand", "Framer Motion"],
    githubUrl: "https://github.com/YodiHernando/Blanc",
    liveUrl: "https://blanc-omega.vercel.app/",
  },
  {
    number: "04",
    title: { en: "Bidan Jejaring KC Batam", id: "Bidan Jejaring KC Batam" },
    description: {
      en: "Nearest midwife finder with geolocation showing closest available midwife.",
      id: "Pencarian bidan terdekat dengan geolokasi yang menampilkan bidan terdekat.",
    },
    tech: ["Laravel 12", "MySQL", "Leaflet.js", "OpenStreetMap", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: "https://bidanjejaringkcbatam.com/",
  },
];

function getScreenshotUrl(url: string | null): string {
  if (!url) return "";
  const encoded = encodeURIComponent(url);
  return `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url`;
}

function ProjectModal({ project, onClose }: { project: typeof projects[number] & { screenshotUrl: string }; onClose: () => void }) {
  const { pick } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div className="overflow-hidden rounded-lg bg-zinc-950 border border-[#27272A] max-w-3xl w-full max-h-[90vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
          tabIndex={0}
        >
          <div className="relative w-full h-64 bg-zinc-900">
            <Image
              src={project.screenshotUrl}
              alt={`${pick(project.title)} screenshot`}
              fill className="object-cover" style={{ objectPosition: "top" }} unoptimized
            />
          </div>
          <div className="p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-white">{pick(project.title)}</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-400">{pick(project.description)}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded border border-[#27272A] bg-zinc-900 px-2 py-0.5 text-xs text-zinc-400">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-[#27272A] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white">
                  <GithubIcon className="size-3.5" /> GitHub
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-[#27272A] bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white">
                  <ExternalLink className="size-3.5" /> Live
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
    <section id="projects" className="border-t border-[#27272A]">
      <div className="section-shell section-spacing">
        <AnimatedEntry>
          <p className="eyebrow mb-3">{pick({ en: "Selected projects", id: "Proyek terpilih" })}</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {pick({ en: "Selected projects", id: "Proyek pilihan" })}
          </h2>
        </AnimatedEntry>
        <AnimatedEntry delay={0.1}>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 underline underline-offset-4 transition hover:text-white">
            {pick({ en: "View all on GitHub", id: "Lihat semua di GitHub" })}
          </a>
        </AnimatedEntry>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedEntry key={project.number} delay={index * 0.06}>
            <article
                className="group cursor-pointer rounded-lg border border-[#27272A] bg-zinc-950 transition-colors hover:border-zinc-700"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                  <Image
                    src={getScreenshotUrl(project.liveUrl)}
                    alt={`${pick(project.title)} preview`}
                    fill className="object-cover" style={{ objectPosition: "top" }} unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    placeholder="empty"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-semibold tracking-[-0.08em] text-white/[0.06] transition duration-500 group-hover:scale-110">
                      {project.number}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-zinc-950/0 transition duration-300 group-hover:bg-zinc-950/30" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold tracking-tight text-white transition group-hover:text-white/80">
                    {pick(project.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400 line-clamp-2">
                    {pick(project.description)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="rounded border border-[#27272A] bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-2 pt-4">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded border border-[#27272A] bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:text-white">
                        <GithubIcon className="size-3" /> GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded border border-[#27272A] bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-400 transition hover:text-white">
                        <ExternalLink className="size-3" /> Live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </AnimatedEntry>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <ProjectModal
              project={{
                ...selectedProject,
                screenshotUrl: getScreenshotUrl(selectedProject.liveUrl),
              }}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
