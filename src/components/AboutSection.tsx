"use client";

import { FileDown, MapPin } from "lucide-react";
import { EXPERIENCES, PROFILE } from "@/data/portfolio";

const STATS = [
  { value: "15%", label: "Performance & Query Gain" },
  { value: "6", label: "Verified Certifications" },
  { value: "3.52", label: "Informatics GPA / 4.00" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#0d0d10] py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Bio & Stats */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              03 / ABOUT
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white leading-[1.12]">
              Engineering scalable web systems from banking front-ends to full-stack products.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              <p>
                I&apos;m{" "}
                <strong className="font-semibold text-neutral-950 dark:text-white">
                  Muhammad Irfan Suherman
                </strong>
                , a Software Engineer specializing in Front-End and Full-Stack
                development based in Jakarta, Indonesia. With hands-on experience in
                the banking sector at{" "}
                <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                  PT Bank Negara Indonesia (Persero) Tbk
                </strong>
                , civic platforms at{" "}
                <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                  PT Smart Creative Technology
                </strong>
                , and independent freelance delivery, I build reliable web software
                tailored to real business workflows.
              </p>
              <p>
                Working across React.js, Next.js, TypeScript, Tailwind CSS, PHP
                (Laravel), and Python (Flask) alongside MySQL, PostgreSQL, and
                MongoDB, I focus on Server-Side Rendering (SSR), micro-frontend
                architecture, and query optimization—delivering up to 15% faster
                performance and clean, responsive user experiences.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 dark:bg-white px-6 py-3 text-xs font-medium tracking-wide text-white dark:text-neutral-950 hover:opacity-90 transition-opacity"
              >
                <FileDown className="h-4 w-4" />
                <span>Download CV ATS (PDF)</span>
              </a>

              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 min-[420px]:grid-cols-3 gap-5 sm:gap-4 border-t border-black/[0.08] dark:border-white/[0.08] pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Experience Timeline */}
        <div className="lg:col-span-6 min-w-0">
          <div className="rounded-3xl border border-black/[0.08] dark:border-white/[0.09] bg-neutral-50/70 dark:bg-neutral-900/50 p-5 sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400 mb-6">
              EXPERIENCE TIMELINE
            </p>
            <div className="space-y-8">
              {EXPERIENCES.map((exp, index) => (
                <div
                  key={exp.period}
                  className={`relative pl-6 ${
                    index !== EXPERIENCES.length - 1
                      ? "pb-8 border-l border-black/[0.12] dark:border-white/[0.14]"
                      : "border-l border-transparent"
                  }`}
                >
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-neutral-950 dark:bg-white ring-4 ring-neutral-50 dark:ring-neutral-900" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400">
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                      {exp.location}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-neutral-950 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
                    {exp.company}
                  </p>
                  {exp.summary.includes("\n") ? (
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 list-disc pl-4 marker:text-neutral-400">
                      {exp.summary
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                    </ul>
                  ) : (
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {exp.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
