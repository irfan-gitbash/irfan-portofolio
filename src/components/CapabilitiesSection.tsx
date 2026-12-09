"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { CAPABILITIES, TECH_STACK } from "@/data/portfolio";

export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="what-i-can-do"
      className="relative border-t border-black/[0.07] dark:border-white/[0.08] bg-[#f6f6f6] dark:bg-[#09090b] py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              02 / WHAT I CAN DO
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              From Figma &amp; banking front-ends to scalable full-stack systems.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
              Experienced across the banking sector at PT Bank Negara Indonesia (Persero)
              Tbk and full-stack product delivery—transforming Figma designs into
              responsive SSR interfaces, integrating REST APIs, and building data-driven
              web systems with React.js, Next.js, Laravel, and Python.
            </p>
          </div>
        </div>

        {/* Interactive Capability Accordion List */}
        <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] border-y border-black/[0.08] dark:border-white/[0.08]">
          {CAPABILITIES.map((cap, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={cap.number} className="py-6 sm:py-8">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full text-left flex items-start sm:items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex min-w-0 flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                    <span className="font-mono text-xs tracking-[0.2em] text-neutral-400 dark:text-neutral-500 shrink-0">
                      /{cap.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="break-words text-lg sm:text-2xl lg:text-3xl font-medium tracking-tight text-neutral-950 dark:text-white group-hover:translate-x-1 transition-transform duration-200">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                        {cap.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`mt-1 sm:mt-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.12] transition-all duration-300 ${
                      isOpen
                        ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 rotate-180"
                        : "text-neutral-700 dark:text-neutral-300 group-hover:border-neutral-950 dark:group-hover:border-white"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-5 sm:pl-14 grid grid-cols-1 md:grid-cols-12 gap-6">
                    <p className="md:col-span-7 text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {cap.description}
                    </p>
                    <div className="md:col-span-5 flex flex-wrap gap-2 content-start">
                      {cap.deliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-neutral-900 border border-black/[0.08] dark:border-white/[0.1] px-3.5 py-1.5 font-mono text-[11px] text-neutral-800 dark:text-neutral-200"
                        >
                          <Sparkles className="h-3 w-3 text-neutral-400" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Core Tech Stack Strip */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400 shrink-0">
            CORE STACK
          </span>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-white/80 dark:bg-neutral-900/80 px-3.5 py-1 font-mono text-xs text-neutral-800 dark:text-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
