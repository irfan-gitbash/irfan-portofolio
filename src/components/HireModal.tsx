"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, FileDown, Mail, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface HireModalProps {
  open: boolean;
  onClose: () => void;
}

interface SocialChannel {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  badge?: string;
  icon: ReactNode;
}

const CHANNELS: SocialChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    subtitle: PROFILE.whatsapp.display,
    href: PROFILE.whatsapp.href,
    badge: "Fast Reply",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 20.5 11.7Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.4 9.1c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6.9 1.4 1.7 1.9.7.5 1.3.7 1.6.8.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5 0 .6-.4 1.2-1 1.4-.6.2-1.4.2-2.4-.1-1.3-.4-2.7-1.3-3.9-2.5-1.2-1.2-2-2.5-2.3-3.7-.2-.8 0-1.5.4-1.9Z"
        />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    subtitle: "/in/muhammad-irfan-suherman-7b7871194",
    href: PROFILE.linkedin,
    badge: "Profile",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path strokeLinecap="round" d="M8 11v5M8 8v.01M12 16v-5m0 2c0-1.4 1.1-2 2.2-2 1.2 0 1.8.8 1.8 2.2V16" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    subtitle: "@irfan-gitbash",
    href: PROFILE.github,
    badge: "Code",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        />
      </svg>
    ),
  },
];

export function HireModal({ open, onClose }: HireModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hire-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto overscroll-contain rounded-3xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-neutral-900 p-5 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400">
              CONNECT &amp; SOCIAL MEDIA
            </p>
            <h2
              id="hire-modal-title"
              className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white"
            >
              Reach out to {PROFILE.shortName}
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-300">
              Connect directly via social channels or download my latest ATS CV.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close connect modal"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.15] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Social Media Channels */}
        <div className="mt-6 space-y-3">
          {CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-50/70 dark:bg-neutral-800/50 p-4 hover:border-neutral-950 dark:hover:border-white/40 hover:bg-white dark:hover:bg-neutral-800 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/[0.07] dark:border-white/[0.1] bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white">
                  {channel.icon}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-neutral-950 dark:text-white">
                      {channel.label}
                    </span>
                    {channel.badge && (
                      <span className="rounded-full bg-neutral-200/70 dark:bg-neutral-700/80 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] uppercase text-neutral-700 dark:text-neutral-200">
                        {channel.badge}
                      </span>
                    )}
                  </div>
                  <p className="truncate font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {channel.subtitle}
                  </p>
                </div>
              </div>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.14] text-neutral-700 dark:text-neutral-200 group-hover:bg-neutral-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-colors">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>

        {/* Download CV ATS Primary Action */}
        <a
          href={PROFILE.cvUrl}
          download={PROFILE.cvFileName}
          className="mt-5 flex w-full items-center justify-between gap-3 rounded-2xl bg-neutral-950 dark:bg-white px-5 py-4 text-white dark:text-neutral-950 hover:opacity-90 transition-opacity"
        >
          <div className="flex items-center gap-3">
            <FileDown className="h-5 w-5 shrink-0" />
            <div className="text-left">
              <p className="text-sm font-semibold leading-tight">Download CV ATS (PDF)</p>
              <p className="font-mono text-[10px] opacity-75 mt-0.5">
                {PROFILE.cvFileName}
              </p>
            </div>
          </div>
          <span className="rounded-full border border-white/25 dark:border-black/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider">
            PDF
          </span>
        </a>

        {/* Quick Email Copy Bar */}
        <div className="mt-5 pt-4 border-t border-black/[0.07] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] dark:border-white/[0.14] px-3.5 py-1.5 font-mono text-[11px] text-neutral-700 dark:text-neutral-200 hover:border-neutral-950 dark:hover:border-white transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
