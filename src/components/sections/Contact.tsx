"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GitFork as Github,
  Link2 as Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { SectionHeading } from "./SectionHeading";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialValues: FormValues = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const { pick } = useLanguage();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!values.name.trim()) {
      nextErrors.name = pick({ en: "Please enter your name.", id: "Silakan masukkan nama Anda." });
    }
    if (!values.email.trim()) {
      nextErrors.email = pick({ en: "Please enter your email.", id: "Silakan masukkan email Anda." });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = pick({ en: "Enter a valid email address.", id: "Masukkan alamat email yang valid." });
    }
    if (!values.subject.trim()) {
      nextErrors.subject = pick({ en: "Please add a subject.", id: "Silakan tambahkan subjek." });
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = pick({ en: "Message must be at least 10 characters.", id: "Pesan minimal 10 karakter." });
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const emailBody = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        "",
        values.message,
      ].join("\n");
      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(emailBody)}`;

      setSubmitted(true);
      setValues(initialValues);
      window.location.href = mailtoUrl;
    }
  };

  const fieldClass = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:ring-2 focus:ring-blue-500/20 ${
      hasError
        ? "border-red-500/70 focus:border-red-400"
        : "border-zinc-800 hover:border-zinc-700 focus:border-blue-500/60"
    }`;

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] bg-zinc-950/40">
      <div className="absolute -right-40 top-24 -z-10 size-96 rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="section-shell section-spacing">
        <SectionHeading
          eyebrow={pick({ en: "Say hello", id: "Mari terhubung" })}
          title={pick({ en: "Let’s connect and learn together.", id: "Mari terhubung dan belajar bersama." })}
          description={pick({
            en: "Want to talk about technology, campus life, or a project? Send a note here and your email app will prepare the message.",
            id: "Ingin ngobrol tentang teknologi, dunia kuliah, atau sebuah proyek? Isi pesan di sini dan aplikasi email Anda akan menyiapkannya.",
          })}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-medium text-white">
              {pick({ en: "Prefer a direct channel?", id: "Lebih suka saluran langsung?" })}
            </p>
            <div className="mt-6 space-y-3">
              <a href={`mailto:${PROFILE.email}`} className="group flex items-center gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 transition hover:border-blue-500/30 hover:bg-blue-500/[0.06]">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400"><Mail className="size-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">{pick({ en: "Email", id: "Email" })}</p>
                  <p className="truncate text-sm font-medium text-zinc-200">{PROFILE.email}</p>
                </div>
                <ArrowRight className="ml-auto size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-blue-400" />
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 transition hover:border-blue-500/30 hover:bg-blue-500/[0.06]">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400"><Linkedin className="size-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">LinkedIn</p>
                  <p className="truncate text-sm font-medium text-zinc-200">{PROFILE.linkedinLabel}</p>
                </div>
                <ArrowRight className="ml-auto size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-blue-400" />
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 transition hover:border-violet-500/30 hover:bg-violet-500/[0.06]">
                <span className="flex size-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400"><Github className="size-5" /></span>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">GitHub</p>
                  <p className="truncate text-sm font-medium text-zinc-200">{PROFILE.githubLabel}</p>
                </div>
                <ArrowRight className="ml-auto size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-violet-400" />
              </a>
            </div>
            <div className="mt-7 flex items-center gap-2 text-sm text-zinc-500">
              <MapPin className="size-4 text-zinc-600" />
              {pick({ en: `Based in ${PROFILE.location}`, id: `Berdomisili di ${PROFILE.location}` })}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-3xl border border-zinc-800/80 bg-zinc-900/45 p-5 shadow-2xl sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-zinc-300">
                  {pick({ en: "Name", id: "Nama" })}
                </label>
                <input id="name" name="name" value={values.name} onChange={(event) => updateField("name", event.target.value)} placeholder={pick({ en: "Your name", id: "Nama Anda" })} className={fieldClass(Boolean(errors.name))} aria-invalid={Boolean(errors.name)} />
                {errors.name ? <p className="mt-1.5 text-xs text-red-400">{errors.name}</p> : null}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-zinc-300">
                  {pick({ en: "Email", id: "Email" })}
                </label>
                <input id="email" name="email" type="email" value={values.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@example.com" className={fieldClass(Boolean(errors.email))} aria-invalid={Boolean(errors.email)} />
                {errors.email ? <p className="mt-1.5 text-xs text-red-400">{errors.email}</p> : null}
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="subject" className="text-sm font-medium text-zinc-300">
                {pick({ en: "Subject", id: "Subjek" })}
              </label>
              <input id="subject" name="subject" value={values.subject} onChange={(event) => updateField("subject", event.target.value)} placeholder={pick({ en: "What would you like to talk about?", id: "Apa yang ingin Anda bicarakan?" })} className={fieldClass(Boolean(errors.subject))} aria-invalid={Boolean(errors.subject)} />
              {errors.subject ? <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p> : null}
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="text-sm font-medium text-zinc-300">
                {pick({ en: "Message", id: "Pesan" })}
              </label>
              <textarea id="message" name="message" rows={6} value={values.message} onChange={(event) => updateField("message", event.target.value)} placeholder={pick({ en: "Share a little context about what you’d like to discuss...", id: "Ceritakan sedikit konteks tentang hal yang ingin Anda diskusikan..." })} className={`${fieldClass(Boolean(errors.message))} resize-none`} aria-invalid={Boolean(errors.message)} />
              {errors.message ? <p className="mt-1.5 text-xs text-red-400">{errors.message}</p> : null}
            </div>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.div whileHover={{ scale: 1.025 }} whileTap={{ scale: 0.98 }}>
                <Button type="submit" size="lg" className="h-12 w-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-6 text-white shadow-glow hover:from-blue-400 hover:to-violet-400 sm:w-auto">
                  <Send className="size-4" />
                  {pick({ en: "Continue via Email", id: "Lanjutkan lewat Email" })}
                </Button>
              </motion.div>
              {submitted ? (
                <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} role="status" className="flex items-center gap-2 text-sm text-emerald-400">
                  <CheckCircle2 className="size-4" />
                  {pick({ en: "Opening your email app…", id: "Membuka aplikasi email…" })}
                </motion.p>
              ) : null}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
