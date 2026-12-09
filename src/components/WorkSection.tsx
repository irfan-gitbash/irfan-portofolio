"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";

type FilterCategory = "All" | Project["category"];
const CATEGORIES: FilterCategory[] = [
  "All",
  "Full-Stack",
  "Decision Support",
  "AI & Expert Systems",
];

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-100 dark:bg-neutral-950 flex flex-col">
      {/* Minimal Browser Chrome Bar */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/80 dark:bg-neutral-900/80">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          <span className="h-2 w-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        </div>
        <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-neutral-500 dark:text-neutral-400">
          {project.accentLabel}
        </span>
      </div>

      {/* Real LinkedIn Project UI Screenshot */}
      <div className="relative aspect-[16/10] w-full bg-white dark:bg-neutral-900 p-2">
        <Image
          src={project.image}
          alt={`${project.title} application preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

export function WorkSection() {
  const [filter, setFilter] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative border-t border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#0d0d10] py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              01 / SELECTED WORK
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Crafted systems & digital products.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-3.5 py-2 sm:px-4 sm:py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-all cursor-pointer ${
                    active
                      ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                      : "border border-black/[0.1] dark:border-white/[0.12] text-neutral-600 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-3xl border border-black/[0.08] dark:border-white/[0.09] bg-neutral-50/70 dark:bg-neutral-900/50 p-5 sm:p-6 hover:border-neutral-950 dark:hover:border-white/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400">
                    {project.index} · {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                    {project.year}
                  </span>
                </div>

                <ProjectPreview project={project} />

                <div className="mt-5 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="min-w-0 break-words text-lg sm:text-xl font-semibold tracking-tight text-neutral-950 dark:text-white group-hover:underline underline-offset-4 leading-snug">
                      {project.title}
                    </h3>
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.15] text-neutral-900 dark:text-white group-hover:bg-neutral-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-colors">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                    {project.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white dark:bg-neutral-800 border border-black/[0.06] dark:border-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-neutral-900 p-5 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400">
                  {selectedProject.index} · {selectedProject.role} · {selectedProject.year}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1.5 break-words text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.15] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectPreview project={selectedProject} />
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 p-4 border border-black/[0.05] dark:border-white/[0.06]">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-1.5">
                  Challenge
                </p>
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {selectedProject.challenge}
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 p-4 border border-black/[0.05] dark:border-white/[0.06]">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-1.5">
                  Architecture & Solution
                </p>
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-neutral-500 dark:text-neutral-400 mb-2.5">
                Key Highlights
              </p>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-200"
                  >
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-neutral-900 dark:text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-black/[0.07] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 dark:bg-white px-4 py-1.5 font-mono text-[11px] text-white dark:text-neutral-950 hover:opacity-90"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] dark:border-white/[0.18] px-4 py-1.5 font-mono text-[11px] text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
