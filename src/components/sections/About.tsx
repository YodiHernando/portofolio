"use client";

import { BookOpen, GitFork as GithubIcon, GraduationCap, MapPin } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { AnimatedEntry } from "../ui/AnimatedEntry";

function StatItem({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[0.375rem] border border-[#27272A] bg-[#18181B] text-zinc-500">
        <Icon className="size-[16px]" />
      </span>
      <div>
        <p className="text-sm font-medium text-white">{value}</p>
        {sub && <p className="text-[11px] text-zinc-500">{sub}</p>}
        <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600">{label}</p>
      </div>
    </div>
  );
}

export function About() {
  const { pick } = useLanguage();

  return (
    <section id="about" className="border-t border-[#27272A]">
      <div className="section-shell section-spacing">
        <AnimatedEntry>
          <p className="eyebrow mb-3">{pick({ en: "About me", id: "Tentang saya" })}</p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            {pick({
              en: "Learning seriously, one project at a time.",
              id: "Belajar dengan serius, satu proyek demi satu.",
            })}
          </h2>
        </AnimatedEntry>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left: paragraph */}
          <div>
            <AnimatedEntry delay={0.08}>
              <div className="space-y-5 text-pretty leading-7 text-zinc-400">
                <p>
                  {pick({
                    en: `I'm ${PROFILE.name}, an ${PROFILE.age}-year-old Information Systems student based in Batam. Before college, I studied Software and Game Development (PPLG) at vocational high school, where I first became interested in programming and web development.`,
                    id: `Saya ${PROFILE.name}, mahasiswa Sistem Informasi berusia ${PROFILE.age} tahun yang berdomisili di Batam. Sebelum kuliah, saya menempuh jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) di SMK, tempat saya mulai tertarik pada pemrograman dan pengembangan web.`,
                  })}
                </p>
                <p>
                  {pick({
                    en: "This portfolio is a personal space to experiment, document my progress, and share what I build while learning. I'm still exploring the areas I want to study more deeply, so I value curiosity, consistency, and honest progress over big claims.",
                    id: "Portofolio ini adalah ruang pribadi untuk bereksperimen, mencatat perkembangan, dan membagikan hal-hal yang saya bangun sambil belajar. Saya masih mengeksplorasi bidang yang ingin saya dalami, jadi saya lebih menghargai rasa ingin tahu, konsistensi, dan perkembangan yang jujur daripada klaim besar.",
                  })}
                </p>
              </div>
            </AnimatedEntry>

            <AnimatedEntry delay={0.16}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-[0.375rem] bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200 active:scale-[0.98] active:bg-zinc-300"
              >
                <GithubIcon className="size-4" />
                {pick({ en: "Explore my GitHub", id: "Lihat GitHub saya" })}
              </a>
            </AnimatedEntry>

            <hr className="my-10 border-[#27272A]" />

            <AnimatedEntry delay={0.2}>
              <div className="space-y-6">
                <StatItem
                  icon={GraduationCap}
                  label={"Vocational school"}
                  value="PPLG"
                  sub={pick({ en: "Software & Game Development", id: "Pengembangan Perangkat Lunak & Gim" })}
                />
                <StatItem
                  icon={BookOpen}
                  label={"Current study"}
                  value="Information Systems"
                  sub={pick({ en: "Undergraduate degree", id: "Program sarjana" })}
                />
                <StatItem
                  icon={MapPin}
                  label={"Based in"}
                  value={PROFILE.location}
                />
              </div>
            </AnimatedEntry>
          </div>

          {/* Right: visual card */}
          <AnimatedEntry delay={0.1}>
            <div className="relative mt-2 lg:mt-10">
              <div className="overflow-hidden border border-[#27272A] bg-[#0C0C0E] rounded-xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0C0C0E] p-6">
                  <img
                    src="/image/Omari2.jpg"
                    alt={PROFILE.name}
                    className="absolute inset-0 size-full object-cover -translate-y-4 scale-75 rounded-2xl"
                    style={{
                      maskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)",
                      WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%)",
                    }}
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[0.375rem] border border-[#27272A] bg-[#18181B]/80 p-3">
                    <span className="flex size-9 items-center justify-center rounded-[0.375rem] border border-[#27272A] bg-[#18181B] text-zinc-500">
                      <BookOpen className="size-[16px]" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">{PROFILE.name}</p>
                      <p className="text-[11px] text-zinc-500">
                        {pick({ en: "Information Systems", id: "Sistem Informasi" })}
                      </p>
                    </div>
                    <span className="ml-auto size-2 rounded-full bg-[#33E092]/60" />
                  </div>
                </div>
              </div>
            </div>
          </AnimatedEntry>
        </div>
      </div>
    </section>
  );
}
