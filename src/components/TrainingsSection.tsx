"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Award, Calendar, Clock, ExternalLink, Expand, X } from "lucide-react";
import { TRAININGS, type TrainingItem } from "@/data/portfolio";

type TrainingFilter = "All" | TrainingItem["type"];
const TRAINING_TYPES: TrainingFilter[] = ["All", "Dicoding", "freeCodeCamp"];

export function TrainingsSection() {
  const [filter, setFilter] = useState<TrainingFilter>("All");
  const [selectedCert, setSelectedCert] = useState<TrainingItem | null>(null);

  const items =
    filter === "All"
      ? TRAININGS
      : TRAININGS.filter((item) => item.type === filter);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="trainings"
      className="relative border-t border-black/[0.07] dark:border-white/[0.08] bg-[#f6f6f6] dark:bg-[#09090b] py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              04 / TRAININGS & WORKSHOPS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Continuous craft & shared knowledge.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter training certifications by issuer"
            className="flex flex-wrap gap-2"
          >
            {TRAINING_TYPES.map((type) => {
              const active = filter === type;
              return (
                <button
                  key={type}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(type)}
                  className={`rounded-full px-3.5 py-2 sm:px-4 sm:py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-all cursor-pointer ${
                    active
                      ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                      : "border border-black/[0.1] dark:border-white/[0.12] text-neutral-600 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="group rounded-3xl border border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-neutral-900/70 p-5 sm:p-6 flex flex-col justify-between hover:border-neutral-950 dark:hover:border-white/35 transition-all duration-300"
            >
              <div>
                {/* Certificate Image Frame */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(item)}
                  aria-label={`Preview certificate ${item.title}`}
                  className="relative mb-5 block w-full aspect-[16/11] overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-100 dark:bg-neutral-950 cursor-pointer focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white"
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.issuer} certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-neutral-950/85 dark:bg-white/90 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase text-white dark:text-neutral-950 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="h-3 w-3" />
                    Preview
                  </span>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-3 py-1 font-mono text-[10px] tracking-[0.15em] uppercase text-neutral-800 dark:text-neutral-200">
                    <Award className="h-3 w-3" />
                    {item.badge}
                  </span>
                  <div className="flex items-center gap-2.5 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {item.year}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {item.duration}
                    </span>
                  </div>
                </div>

                <h3 className="break-words text-lg font-semibold tracking-tight text-neutral-950 dark:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 break-words font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  {item.issuer} · ID {item.credentialId}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.topics.slice(0, 2).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:text-neutral-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-neutral-900 dark:text-white hover:underline underline-offset-4"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-3xl border border-black/[0.1] dark:border-white/[0.14] bg-white dark:bg-neutral-900 p-4 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="min-w-0">
                <p className="break-words font-mono text-[11px] tracking-[0.16em] uppercase text-neutral-500 dark:text-neutral-400">
                  {selectedCert.issuer} · {selectedCert.year} · ID {selectedCert.credentialId}
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 break-words text-lg sm:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.15] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-100 dark:bg-neutral-950 p-2 sm:p-4">
              <Image
                src={selectedCert.image}
                alt={`${selectedCert.title} full certificate`}
                width={850}
                height={620}
                className="w-full h-auto rounded-xl object-contain"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:text-neutral-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              <a
                href={selectedCert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 dark:bg-white px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-white dark:text-neutral-950 hover:opacity-90 transition-opacity"
              >
                <span>Verify Official Credential</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
