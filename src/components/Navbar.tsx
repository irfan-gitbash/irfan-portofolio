"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "work", label: "WORK", href: "#work" },
  { id: "what-i-can-do", label: "WHAT I CAN DO", href: "#what-i-can-do" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "trainings", label: "TRAININGS", href: "#trainings" },
];

const subscribeToTheme = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};

const getThemeSnapshot = () =>
  document.documentElement.classList.contains("dark");

const getServerThemeSnapshot = () => false;

interface NavbarProps {
  onOpenHire: () => void;
}

export function Navbar({ onOpenHire }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("work");
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("irfan-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-3 sm:top-5 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-5xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between gap-2 rounded-full border border-black/[0.07] dark:border-white/[0.1] bg-white/92 dark:bg-neutral-900/90 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-colors duration-300"
        >
          {/* Left: Monogram + Name */}
          <a
            href="#top"
            onClick={() => {
              setActiveSection("work");
              setMobileOpen(false);
            }}
            className="flex shrink-0 items-center gap-2.5 sm:gap-3 group focus:outline-none"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-serif italic text-sm sm:text-base tracking-tight shadow-sm transition-transform duration-300 group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <span className="font-mono text-[11px] sm:text-xs lg:text-[13px] font-medium tracking-[0.22em] sm:tracking-[0.28em] text-neutral-900 dark:text-neutral-100 uppercase whitespace-nowrap">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Center: Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-4 lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative py-1.5 font-mono text-[10.5px] lg:text-[11px] tracking-[0.1em] lg:tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? "text-neutral-950 dark:text-white font-semibold"
                        : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-neutral-950 dark:bg-white transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Theme Toggle + Hire Me CTA */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.06] dark:border-white/[0.1] bg-neutral-50 dark:bg-neutral-800/80 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Moon className="hidden dark:block h-4 w-4 text-neutral-100" />
              <Sun className="block dark:hidden h-4 w-4 text-amber-500 fill-amber-400" />
            </button>

            <button
              type="button"
              onClick={onOpenHire}
              className="hidden sm:inline-flex shrink-0 items-center justify-center rounded-full border border-neutral-900 dark:border-neutral-200 px-4 lg:px-5 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap text-neutral-950 dark:text-neutral-100 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-all duration-200 cursor-pointer"
            >
              Hire Me
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.12] text-neutral-900 dark:text-neutral-100 cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Panel */}
        {mobileOpen && (
          <div className="mt-2 md:hidden rounded-3xl border border-black/[0.08] dark:border-white/[0.1] bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md p-4 sm:p-5 shadow-xl">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                        isActive
                          ? "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-950 dark:text-white font-semibold"
                          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/40"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-neutral-950 dark:bg-white" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenHire();
              }}
              className="mt-3 w-full rounded-full bg-neutral-950 dark:bg-white py-3 text-xs font-medium tracking-wide text-white dark:text-neutral-950 cursor-pointer"
            >
              Hire Me
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
