"use client";

import { Braces, Database, LayoutTemplate } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { AnimatedEntry } from "@/components/ui/AnimatedEntry";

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
    title: { en: "Database", id: "Database" },
    description: { en: "Data models built for real products.", id: "Model data untuk produk nyata." },
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    key: "tools",
    title: { en: "DevOps & Tools", id: "DevOps & Tools" },
    description: { en: "A pragmatic workflow from idea to release.", id: "Alur kerja praktis dari ide hingga rilis." },
    icon: LayoutTemplate,
    skills: ["Git", "Docker", "Vercel", "Figma"],
  },
] as const;

function SkillCard({
  group,
  delay,
}: {
  group: (typeof skillGroups)[number];
  delay: number;
}) {
  const { pick } = useLanguage();
  const Icon = group.icon;

  return (
    <AnimatedEntry delay={delay}>
      <article className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-200 hover:border-[#33E092]/25 hover:bg-white/[0.04]">
        <div className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-400 transition group-hover:border-[#33E092]/25 group-hover:text-[#bff4da]">
            <Icon className="size-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white">{pick(group.title)}</h3>
            <p className="mt-0.5 text-xs leading-5 text-zinc-500">{pick(group.description)}</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="rounded border border-[#27272A] bg-zinc-900 px-2 py-0.5 text-[11px] font-medium text-zinc-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </article>
    </AnimatedEntry>
  );
}

export function Skills() {
  const { pick } = useLanguage();

  return (
    <section id="skills" className="border-t section-rule">
      <div className="section-shell section-spacing">
        <AnimatedEntry>
          <p className="editorial-label mb-4">{pick({ en: "Capabilities", id: "Kapabilitas" })}</p>
          <h2 className="display-text max-w-3xl text-balance text-4xl font-semibold text-white sm:text-5xl lg:text-[3.5rem]">
            {pick({ en: "Skills and expertise", id: "Keahlian dan pengalaman" })}
          </h2>
        </AnimatedEntry>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.key} group={group} delay={index * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
