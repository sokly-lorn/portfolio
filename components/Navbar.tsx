"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AmbientSoundPlayer from "@/components/AmbientSoundPlayer";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFAFA]/85 backdrop-blur-md transition-colors dark:border-white/[0.08] dark:bg-[#0B0F17]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#111827] dark:text-[#F3F4F6]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#111827] text-xs font-bold tracking-tight text-white transition group-hover:scale-105 dark:bg-white dark:text-[#0B0F17]">
            SL
          </span>
          <span>Sokly Lorn</span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-slate-900/[0.06] text-[#111827] dark:bg-white/[0.09] dark:text-white"
                    : "text-[#4B5563] hover:bg-slate-900/[0.04] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:bg-white/[0.05] dark:hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-[13px] h-[2px] rounded-full bg-[#111827] dark:bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-2">
          <AmbientSoundPlayer />
          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08] md:hidden"
          >
            {mobileOpen ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200/80 bg-white px-5 py-3 dark:border-white/[0.08] dark:bg-[#0F1522] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-slate-100 text-[#111827] dark:bg-white/10 dark:text-white"
                      : "text-[#4B5563] hover:bg-slate-50 dark:text-[#9CA3AF] dark:hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
