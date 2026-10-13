"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, GitFork as GithubIcon, Link2 as LinkedinIcon, Mail, MapPin, Send as SendIcon } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { PROFILE } from "@/lib/profile";
import { AnimatedEntry } from "@/components/ui/AnimatedEntry";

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
  const [loading, setLoading] = useState(false);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
      setLoading(true);
      try {
        const response = await fetch("https://formspree.io/f/xnpapbdw", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            subject: values.subject,
            message: values.message,
          }),
        });

        if (!response.ok) {
          throw new Error("Contact form request failed");
        }

        setSubmitted(true);
        setValues(initialValues);
        setTimeout(() => setSubmitted(false), 5000);
      } catch {
        setErrors({ message: pick({ en: "Failed to send. Please email directly.", id: "Gagal mengirim. Kirim langsung lewat email." }) });
      } finally {
        setLoading(false);
      }
    }
  };

  const inputClass = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border bg-[#101211] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#33E092]/50 focus:ring-2 focus:ring-[#33E092]/10 ${
      hasError ? "border-red-500" : "border-[#27272A] hover:border-zinc-700"
    }`;

  return (
    <section id="contact" className="border-t section-rule">
      <div className="section-shell section-spacing">
        <AnimatedEntry>
          <p className="editorial-label mb-4">{pick({ en: "Say hello", id: "Mari terhubung" })}</p>
          <h2 className="display-text text-balance text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            {pick({ en: "Let's connect", id: "Mari terhubung" })}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
            {pick({
              en: "Want to talk about technology, campus life, or a project? Send a note here and I'll get back to you.",
              id: "Ingin ngobrol soal teknologi, kuliah, atau proyek? Kirim pesan, saya akan membalas.",
            })}
          </p>
        </AnimatedEntry>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <AnimatedEntry delay={0.1}>
            <p className="text-sm font-medium text-white">{pick({ en: "Direct channels", id: "Saluran langsung" })}</p>
            <div className="mt-5 space-y-2.5">
              <a href={`mailto:${PROFILE.email}`} className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 transition-colors hover:border-[#33E092]/25 hover:bg-white/[0.04] sm:gap-4 sm:p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded border border-[#27272A] bg-zinc-900 text-zinc-500 sm:size-10">
                  <Mail className="size-3.5 sm:size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] text-zinc-500">{pick({ en: "Email", id: "Email" })}</p>
                  <p className="truncate text-xs sm:text-sm font-medium text-zinc-200">{PROFILE.email}</p>
                </div>
                <ArrowRight className="ml-auto size-3.5 shrink-0 sm:size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-zinc-300" />
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 transition-colors hover:border-[#33E092]/25 hover:bg-white/[0.04] sm:gap-4 sm:p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded border border-[#27272A] bg-zinc-900 text-zinc-500 sm:size-10">
                  <LinkedinIcon className="size-3.5 sm:size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px]">LinkedIn</p>
                  <p className="truncate text-xs sm:text-sm font-medium text-zinc-200">{PROFILE.linkedinLabel}</p>
                </div>
                <ArrowRight className="ml-auto size-3.5 shrink-0 sm:size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-zinc-300" />
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 transition-colors hover:border-[#33E092]/25 hover:bg-white/[0.04] sm:gap-4 sm:p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded border border-[#27272A] bg-zinc-900 text-zinc-500 sm:size-10">
                  <GithubIcon className="size-3.5 sm:size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px]">GitHub</p>
                  <p className="truncate text-xs sm:text-sm font-medium text-zinc-200">{PROFILE.githubLabel}</p>
                </div>
                <ArrowRight className="ml-auto size-3.5 shrink-0 sm:size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-zinc-300" />
              </a>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500 sm:mt-6 sm:text-sm">
              <MapPin className="size-4 text-zinc-600" />
              {pick({ en: `Based in ${PROFILE.location}`, id: `Berdomisili di ${PROFILE.location}` })}
            </div>
          </AnimatedEntry>

          <AnimatedEntry delay={0.15}>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-zinc-300">
                    {pick({ en: "Name", id: "Nama" })}
                  </label>
                  <input
                    id="name" name="name" value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder={pick({ en: "Your name", id: "Nama Anda" })}
                    className={inputClass(Boolean(errors.name))}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-zinc-300">
                    {pick({ en: "Email", id: "Email" })}
                  </label>
                  <input
                    id="email" name="email" type="email" value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass(Boolean(errors.email))}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="text-sm font-medium text-zinc-300">
                  {pick({ en: "Subject", id: "Subjek" })}
                </label>
                <input
                  id="subject" name="subject" value={values.subject}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder={pick({ en: "What about?", id: "Tentang apa?" })}
                  className={inputClass(Boolean(errors.subject))}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-zinc-300">
                  {pick({ en: "Message", id: "Pesan" })}
                </label>
                <textarea
                  id="message" name="message" rows={5}
                  value={values.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder={pick({ en: "Tell me about your idea...", id: "Ceritakan ide Anda..." })}
                  className={`${inputClass(Boolean(errors.message))} resize-none`}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>
              <div className="flex items-center gap-4 pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-11 items-center gap-2 rounded bg-white px-5 text-sm font-medium text-black transition hover:bg-zinc-200 active:scale-[0.98] active:bg-zinc-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span>{pick({ en: "Sending...", id: "Mengirim..." })}</span>
                  ) : (
                    <>
                      <SendIcon className="size-4" />
                      {pick({ en: "Send Message", id: "Kirim Pesan" })}
                    </>
                  )}
                </motion.button>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    role="status"
                    className="text-sm text-[#33E092]"
                  >
                    {pick({ en: "Message sent! I'll reply soon.", id: "Pesan terkirim! Saya akan membalas segera." })}
                  </motion.p>
                )}
              </div>
            </form>
          </AnimatedEntry>
        </div>
      </div>
    </section>
  );
}
