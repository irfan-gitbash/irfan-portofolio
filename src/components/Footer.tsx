"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface FooterProps {
  onOpenHire: () => void;
}

export function Footer({ onOpenHire }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0d0d10] py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 pb-12 sm:pb-14 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-neutral-500 dark:text-neutral-400 mb-3">
              GET IN TOUCH
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
              Let&apos;s build something enduring.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenHire}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 dark:bg-white px-6 py-3 text-xs font-medium tracking-wide text-white dark:text-neutral-950 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-black/[0.12] dark:border-white/[0.14] px-4 sm:px-5 py-3 font-mono text-xs text-neutral-800 dark:text-neutral-200 hover:border-neutral-950 dark:hover:border-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-serif italic text-sm">
              {PROFILE.monogram}
            </span>
            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
              © 2026 {PROFILE.fullName}. Crafted with Next.js & Tailwind CSS v4.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] tracking-[0.14em] uppercase text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                {social.label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-full border border-black/[0.1] dark:border-white/[0.12] px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-neutral-700 dark:text-neutral-300 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
