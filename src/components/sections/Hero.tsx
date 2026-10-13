"use client";

import { useEffect, useMemo, useState, type FC, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, GitFork as GHA } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";

type Tok = { t: string; c?: string };

interface TLine {
  pre?: string;
  toks: Tok[];
  instant?: boolean;
  prompt?: boolean;
}

const lineSum = (l: TLine) => (l.instant || l.prompt ? 1 : l.toks.reduce((a, b) => a + b.t.length, 0));

const TerminalBody: FC<{ lines: TLine[] }> = ({ lines }) => {
  const reduced = useReducedMotion();
  const [chars, setChars] = useState(0);

  const starts = useMemo(() => {
    const s: number[] = [];
    let acc = 0;
    for (const l of lines) {
      s.push(acc);
      acc += lineSum(l);
    }
    return s;
  }, [lines]);

  const total = useMemo(
    () => lines.reduce((a, l) => a + lineSum(l), 0),
    [lines]
  );

  useEffect(() => {
    setChars(0);
    if (reduced) {
      setChars(total);
      return;
    }
    let t = 0;
    const step = (c: number) => {
      setChars(c);
      if (c >= total) {
        t = window.setTimeout(() => step(0), 3200);
        return;
      }
      t = window.setTimeout(() => step(c + 1), 20 + Math.random() * 34);
    };
    step(0);
    return () => clearTimeout(t);
  }, [lines, total, reduced]);

  const out: ReactNode[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const s = starts[i];
    if (chars < s) break;
    if (l.prompt) {
      out.push(
        <div key={i} className="whitespace-pre">
          <span className="text-[#33E092]">$</span>{" "}
          <span className="terminal-caret inline-block h-[13px] w-[7px] translate-y-[2px] rounded-[1px] bg-[#33E092]" />
        </div>
      );
      continue;
    }
    if (l.instant) {
      out.push(
        <div key={i} className="whitespace-pre">
          {l.toks.map((tk, j) => (
            <span key={j} className={tk.c ?? "text-zinc-400"}>
              {tk.t}
            </span>
          ))}
        </div>
      );
      continue;
    }
    const len = lineSum(l);
    const cons = Math.min(chars - s, len);
    let off = 0;
    out.push(
      <div key={i} className="whitespace-pre">
        {cons > 0 && l.pre && (
          <span className="text-[#33E092]">{l.pre}</span>
        )}
        {l.toks.map((tk, j) => {
          const vis = Math.max(0, Math.min(cons - off, tk.t.length));
          off += tk.t.length;
          return (
            <span key={j} className={tk.c ?? "text-zinc-200"}>
              {tk.t.slice(0, vis)}
            </span>
          );
        })}
      </div>
    );
  }
  return <>{out}</>;
};

export function Hero() {
  const { pick } = useLanguage();
  const lines = useMemo<TLine[]>(
    () => [
      { pre: "$ ", toks: [{ t: "whoami", c: "text-zinc-100" }] },
      {
        toks: [
          {
            t: `${PROFILE.firstName.toLowerCase()}.hernando — batam, indonesia`,
            c: "text-zinc-400",
          },
        ],
        instant: true,
      },
      { toks: [], instant: true },
      {
        pre: "$ ",
        toks: [
          { t: "cat ", c: "text-zinc-100" },
          { t: "profile.json", c: "text-zinc-300" },
        ],
      },
      { toks: [{ t: "{", c: "text-zinc-600" }] },
      {
        toks: [
          { t: "  " },
          { t: `"role"`, c: "text-zinc-200" },
          { t: ": ", c: "text-zinc-500" },
          {
            t: `"${pick({
              en: "information systems student",
              id: "mahasiswa sistem informasi",
            })}"`,
            c: "text-[#33E092]",
          },
          { t: ",", c: "text-zinc-600" },
        ],
      },
      {
        toks: [
          { t: "  " },
          { t: `"stack"`, c: "text-zinc-200" },
          { t: ": ", c: "text-zinc-500" },
          { t: "[", c: "text-zinc-600" },
          { t: `"react", "next.js", "typescript"`, c: "text-[#33E092]" },
          { t: "]", c: "text-zinc-600" },
          { t: ",", c: "text-zinc-600" },
        ],
      },
      {
        toks: [
          { t: "  " },
          { t: `"status"`, c: "text-zinc-200" },
          { t: ": ", c: "text-zinc-500" },
          {
            t: `"${pick({ en: "open to build", id: "terbuka membangun" })}"`,
            c: "text-[#33E092]",
          },
        ],
      },
      { toks: [{ t: "}", c: "text-zinc-600" }] },
      { toks: [], prompt: true },
    ],
    [pick]
  );

  const ct = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const it = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
  };

  const mxv = useMotionValue(0.5);
  const myv = useMotionValue(0.5);
  const rx = useSpring(useTransform(myv, [0.5, 0, 1], [0, 4, -4]), {
    stiffness: 150,
    damping: 18,
  });
  const ry = useSpring(useTransform(mxv, [0.5, 0, 1], [0, -4, 4]), {
    stiffness: 150,
    damping: 18,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mxv.set(x);
    myv.set(y);
    e.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    e.currentTarget.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    mxv.set(0.5);
    myv.set(0.5);
  };

  return (
    <section id="home" className="relative min-h-[calc(100dvh-4rem)] overflow-hidden">
      <div className="section-shell mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={ct}
          initial="hidden"
          animate="visible"
          className="flex min-h-[calc(100dvh-4rem)] flex-col justify-center pt-20 pb-20 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:items-center lg:gap-12"
        >
          <div className="min-w-0">
            <motion.div variants={it} className="mb-6">
              <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#33E092]/20 bg-[#33E092]/[0.06] px-3.5 py-2 text-[10px] font-medium tracking-[0.12em] text-[#a7efce]">
                <span className="size-1.5 rounded-full bg-[#33E092] shadow-[0_0_12px_rgba(51,224,146,0.75)]" />
                {pick({ en: "Learning · Building · Open to connect", id: "Belajar · Membangun · Terbuka terhubung" })}
              </span>
            </motion.div>
            <motion.p
              variants={it}
              className="mb-5 text-[10px] font-medium tracking-[0.2em] text-zinc-500 uppercase"
            >
              {pick({ en: "Information Systems student", id: "Mahasiswa Sistem Informasi" })} · {PROFILE.location}
            </motion.p>
            <motion.h1
              variants={it}
              className="display-text min-h-[3.8em] max-w-3xl text-[clamp(3.25rem,7vw,6.5rem)] font-semibold text-wrap balance text-white lg:min-h-[3.8em]"
              aria-label={pick({ en: "I learn by building things for the web.", id: "Saya belajar sambil membangun produk web." })}
            >
              {pick({
                en: ["I learn by", "building", "things for", "the web."],
                id: ["Saya belajar", "sambil", "membangun", "web."],
              }).map((line) => (
                <span key={line} className="lg:block">{line} </span>
              ))}
            </motion.h1>
            <motion.p
              variants={it}
              className="mt-7 min-h-[9.8em] max-w-xl text-pretty text-[15px] leading-7 text-zinc-400 sm:min-h-[8em] sm:text-lg sm:leading-8 lg:min-h-[7em]"
            >
              {pick({
                en: `I'm ${PROFILE.age}, with a vocational background in Software and Game Development, now studying Information Systems. I use this portfolio to share what I'm learning and building.`,
                id: `Saya berusia ${PROFILE.age} tahun, dengan latar belakang PPLG di SMK, kini mempelajari Sistem Informasi. Portofolio ini adalah tempat saya mendokumentasikan hal-hal yang saya pelajari dan bangun.`,
              })}
            </motion.p>
            <motion.div variants={it} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#d8f9e9] px-6 py-3 text-sm font-semibold text-[#10231a] transition duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
              >
                {pick({ en: "View projects", id: "Lihat proyek" })} <ArrowRight className="size-4" />
              </a>
              <a
                href="#contact"
                className="text-sm text-zinc-400 decoration-zinc-700 underline-offset-4 transition hover:text-white hover:underline"
              >
                {pick({ en: "Get in touch", id: "Hubungi saya" })}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-9 items-center justify-center rounded-[0.375rem] border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-zinc-600 hover:text-white active:scale-[0.98]"
                aria-label="GitHub"
              >
                <GHA className="size-4" />
              </a>
            </motion.div>
          </div>
          <motion.div variants={it} className="mt-12 flex w-full items-center justify-center lg:mt-0">
            <div
              className="relative w-full max-w-md lg:w-[420px]"
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <div
                aria-hidden
                className="absolute -inset-10 rounded-[3rem] bg-[#33E092]/[0.05] blur-3xl"
              />
              <motion.div
                style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
                className="relative rounded-2xl border border-zinc-700/50 bg-[#101411]/80 p-1.5 shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
              >
                <div className="spotlight relative overflow-hidden rounded-[10px] border border-zinc-800/80 bg-[#0c0c0e]">
                  <div className="flex items-center gap-1.5 border-b border-zinc-800/80 bg-zinc-900/40 px-4 py-2.5">
                    <span className="size-2.5 rounded-full bg-zinc-700" />
                    <span className="size-2.5 rounded-full bg-zinc-700" />
                    <span className="size-2.5 rounded-full bg-zinc-700" />
                    <span className="ml-3 font-mono text-[11px] tracking-tight text-zinc-500">
                      yodi@batam: ~
                    </span>
                  </div>
                  <div className="h-[220px] overflow-hidden px-4 py-3 font-mono text-[12.5px] leading-[22px]">
                    <TerminalBody lines={lines} />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1 }, y: { duration: 1.5, repeat: Infinity, repeatType: "reverse" } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-700 transition hover:text-zinc-400"
        aria-label={pick({ en: "Scroll to about", id: "Gulir ke tentang" })}
      >
        <ArrowDown className="size-4" />
      </motion.a>
    </section>
  );
}
