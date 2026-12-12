import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-12 text-sm text-[#4B5563] dark:border-white/[0.08] dark:bg-[#0D121C] dark:text-[#9CA3AF]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
            {PROFILE.name} — {PROFILE.role} · {PROFILE.specialty}
          </p>
          <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF]">
            {PROFILE.locationNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
          <Link href="/" className="transition hover:text-[#111827] dark:hover:text-white">
            Home
          </Link>
          <Link href="/about" className="transition hover:text-[#111827] dark:hover:text-white">
            About
          </Link>
          <Link href="/projects" className="transition hover:text-[#111827] dark:hover:text-white">
            Projects
          </Link>
          <Link href="/experience" className="transition hover:text-[#111827] dark:hover:text-white">
            Experience
          </Link>
          <Link href="/contact" className="transition hover:text-[#111827] dark:hover:text-white">
            Contact
          </Link>
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFilename}
            className="transition hover:text-[#111827] dark:hover:text-white"
          >
            Download CV
          </a>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition hover:text-[#111827] dark:hover:text-white"
          >
            Email
          </a>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#111827] dark:hover:text-white"
          >
            LinkedIn
          </a>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#111827] dark:hover:text-white"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
