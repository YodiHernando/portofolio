"use client";

import { motion } from "framer-motion";
import { Braces, Database, LayoutTemplate, Wrench } from "lucide-react";
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionHeading } from "./SectionHeading";

const toolIcons = {
  React: { icon: SiReact, color: "text-[#61dafb]" },
  "Next.js": { icon: SiNextdotjs, color: "text-white" },
  TypeScript: { icon: SiTypescript, color: "text-[#3178c6]" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "text-[#38bdf8]" },
  "Node.js": { icon: SiNodedotjs, color: "text-[#5fa04e]" },
  Express: { icon: SiExpress, color: "text-zinc-100" },
  Python: { icon: SiPython, color: "text-[#ffd343]" },
  "REST API": { icon: SiOpenapiinitiative, color: "text-[#6ba539]" },
  PostgreSQL: { icon: SiPostgresql, color: "text-[#4169e1]" },
  MongoDB: { icon: SiMongodb, color: "text-[#47a248]" },
  Redis: { icon: SiRedis, color: "text-[#ff4438]" },
  Git: { icon: SiGit, color: "text-[#f05032]" },
  Docker: { icon: SiDocker, color: "text-[#2496ed]" },
  Vercel: { icon: SiVercel, color: "text-white" },
  Figma: { icon: SiFigma, color: "text-[#f24e1e]" },
} as const;

const skillGroups = [
  {
    key: "frontend",
    title: { en: "Frontend", id: "Frontend" },
    description: { en: "Interfaces that feel fast and intuitive.", id: "Antarmuka yang cepat dan intuitif." },
    icon: LayoutTemplate,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "backend",
    title: { en: "Backend", id: "Backend" },
    description: { en: "Reliable APIs and scalable services.", id: "API andal dan layanan yang skalabel." },
    icon: Braces,
    skills: ["Node.js", "Express", "Python", "REST API"],
  },
  {
    key: "database",
    title: { en: "Database", id: "Basis Data" },
    description: { en: "Data models built for real products.", id: "Model data untuk produk nyata." },
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    key: "tools",
    title: { en: "DevOps & Tools", id: "DevOps & Alat" },
    description: { en: "A pragmatic workflow from idea to release.", id: "Alur kerja praktis dari ide hingga rilis." },
    icon: Wrench,
    skills: ["Git", "Docker", "Vercel", "Figma"],
  },
] as const;

export function Skills() {
  const { pick } = useLanguage();

  return (
    <section id="skills" className="border-t border-white/[0.06]">
      <div className="section-shell section-spacing">
        <SectionHeading
          align="center"
          eyebrow={pick({ en: "Capabilities", id: "Kapabilitas" })}
          title={pick({ en: "Tools I use to make ideas real.", id: "Alat yang saya gunakan untuk mewujudkan ide." })}
          description={pick({
            en: "A focused toolkit for crafting robust products across the full web stack.",
            id: "Toolkit terfokus untuk membangun produk tangguh di seluruh lapisan web.",
          })}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.key}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.01 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-blue-500/25 hover:bg-zinc-900/70 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition group-hover:border-blue-400/35 group-hover:shadow-glow">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{pick(group.title)}</h3>
                    <p className="mt-1 text-sm leading-6 text-zinc-500">{pick(group.description)}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const { icon: ToolIcon, color } = toolIcons[skill];

                    return (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="cursor-default gap-2 rounded-full border border-zinc-700/70 bg-zinc-950/70 px-3 py-1.5 font-normal text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-200 hover:shadow-glow-purple"
                      >
                        <ToolIcon
                          aria-hidden="true"
                          className={`size-4 shrink-0 ${color}`}
                        />
                        {skill}
                      </Badge>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
