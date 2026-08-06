"use client";

import { GitFork as GithubIcon, Link2 as LinkedinIcon, Mail } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";

export function Footer() {
  const { pick } = useLanguage();

  return (
    <footer className="border-t border-[#27272A] bg-zinc-950">
      <div className="section-shell py-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs text-zinc-600">
              {pick({
                en: "Designed & built while learning.",
                id: "Dirancang & dibangun sambil belajar.",
              })}
            </p>
            <p className="mt-1 text-[11px] text-zinc-700">
              &copy; {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-600 transition-colors hover:text-zinc-400"
              aria-label="GitHub"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-600 transition-colors hover:text-zinc-400"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-zinc-600 transition-colors hover:text-zinc-400"
              aria-label="Email"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex gap-6 text-xs text-zinc-700">
          <a href="#home" className="underline-offset-4 transition-colors hover:text-zinc-500 hover:underline">Home</a>
          <a href="#about" className="underline-offset-4 transition-colors hover:text-zinc-500 hover:underline">About</a>
          <a href="#projects" className="underline-offset-4 transition-colors hover:text-zinc-500 hover:underline">Projects</a>
          <a href="#contact" className="underline-offset-4 transition-colors hover:text-zinc-500 hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}
