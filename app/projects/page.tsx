import type { Metadata } from "next";
import Link from "next/link";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Quantitative, financial risk (IFRS 9 ECL), high-performance computing (HPC-Dam-Break-2D), and predictive modelling projects by Sokly Lorn.",
};

export default function ProjectsPage() {
  return (
    <main className="bg-[#FAFAFA] py-16 text-[#111827] dark:bg-[#0B0F17] dark:text-[#F3F4F6] sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <section className="mb-12 flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-10 lg:flex-row lg:items-end dark:border-white/[0.08]">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Selected Work
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl dark:text-white">
              Quantitative, Risk &amp; Computing Projects
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#9CA3AF]">
              Focused on IFRS 9 credit risk modelling, parallel numerical PDE solvers, and statistical vs. deep learning benchmarks. Filter by domain below and inspect each methodology breakdown.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] shadow-xs transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
            >
              <span>GitHub Profile ↗</span>
            </a>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
            >
              <span>Industry Experience →</span>
            </Link>
          </div>
        </section>

        {/* Interactive Filterable Grid */}
        <ProjectsBrowser />
      </div>
    </main>
  );
}
