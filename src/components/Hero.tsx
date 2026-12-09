"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const MARQUEE_SEGMENTS = [0, 1];

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 600));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="hero-studio-bg relative min-h-[78svh] sm:min-h-[88svh] lg:min-h-screen w-full overflow-hidden flex flex-col justify-between sm:justify-end pt-24 sm:pt-28"
    >
      <h1 className="sr-only">
        {PROFILE.fullName} — {PROFILE.title}
      </h1>

      {/* Subtle Studio Architectural Grid Hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Mobile-only Compact Role & Availability Pill */}
      <div className="relative z-30 flex sm:hidden justify-center px-4 mt-2 mb-6">
        <div className="inline-flex flex-col items-center gap-1 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] px-4 py-2 text-center shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-neutral-600 dark:text-neutral-300">
              {PROFILE.availability}
            </span>
          </div>
          <p className="font-mono text-[10px] font-medium tracking-[0.1em] uppercase text-neutral-900 dark:text-neutral-100">
            {PROFILE.title}
          </p>
        </div>
      </div>

      {/* Giant Outlined Running Name Marquee Behind Portrait Shoulders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[120px] sm:bottom-[160px] lg:bottom-[185px] xl:bottom-[200px] overflow-hidden select-none z-10"
      >
        <div
          style={{ transform: `translate3d(0, ${scrollY * 0.05}px, 0)` }}
          className="will-change-transform"
        >
          <div className="animate-marquee">
            {MARQUEE_SEGMENTS.map((segment) => (
              <div key={segment} className="flex shrink-0 items-center">
                {MARQUEE_SEGMENTS.map((copy) => (
                  <span
                    key={copy}
                    className="font-display font-extrabold uppercase whitespace-nowrap tracking-[0.035em] outline-display text-[clamp(3.25rem,12.5vw,10.25rem)] leading-none pr-10 sm:pr-20 lg:pr-24"
                  >
                    {PROFILE.fullName}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Centered Portrait Foreground */}
      <div className="relative z-20 mx-auto w-full max-w-[260px] min-[400px]:max-w-[290px] sm:max-w-[350px] lg:max-w-[400px] xl:max-w-[430px] flex justify-center items-end mb-10 sm:mb-14 lg:mb-16">
        <Image
          src="/irfan.png"
          alt="Muhammad Irfan Suherman portrait"
          width={800}
          height={800}
          priority
          sizes="(max-width: 640px) 290px, (max-width: 1024px) 380px, 430px"
          className="w-full h-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] drop-shadow-[0_24px_45px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_28px_60px_rgba(0,0,0,0.75)] select-none"
        />
      </div>

      {/* Bottom Edge Editorial Metadata */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-8 z-30 px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl flex items-end justify-between gap-4">
          <div className="hidden sm:flex flex-col gap-1.5 rounded-2xl bg-white/75 dark:bg-neutral-900/75 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] px-4 py-2.5 pointer-events-auto">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-neutral-600 dark:text-neutral-300">
                {PROFILE.availability}
              </span>
            </div>
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-neutral-900 dark:text-neutral-100">
              {PROFILE.title}
            </p>
          </div>

          <a
            href="#work"
            className="pointer-events-auto ml-auto inline-flex items-center gap-2 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-black/[0.07] dark:border-white/[0.1] px-3.5 sm:px-4 py-2 font-mono text-[9.5px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.18em] uppercase text-neutral-800 dark:text-neutral-200 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 animate-subtle-float" />
          </a>
        </div>
      </div>
    </section>
  );
}
