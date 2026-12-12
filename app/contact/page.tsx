import type { Metadata } from "next";
import CopyEmailButton from "@/components/CopyEmailButton";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sokly Lorn via email, LinkedIn, or GitHub. Based in Germany; upcoming semester at the University of Verona, Italy.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#FAFAFA] py-16 text-[#111827] dark:bg-[#0B0F17] dark:text-[#F3F4F6] sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            Contact Hub
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl dark:text-white">
            Get in Touch
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#9CA3AF]">
            Whether you would like to discuss quantitative finance, credit risk modelling, research collaborations, or data analytics opportunities, feel free to reach out directly.
          </p>
        </div>

        {/* Availability Banner */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 shrink-0 items-center justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#111827] dark:text-white">
                {PROFILE.location} · Upcoming: {PROFILE.nextLocation}
              </p>
              <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                MATHS-DISC Erasmus Mundus Joint Master (Computational Finance &amp; Circular Economy)
              </p>
            </div>
          </div>

          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFilename}
            className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
          >
            Download CV (PDF)
          </a>
        </div>

        {/* Primary Email Card */}
        <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Direct Email
          </p>
          <p className="mt-2 break-all text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
            {PROFILE.email}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
            >
              Open Mail Client
            </a>
            <CopyEmailButton />
          </div>
        </div>

        {/* LinkedIn & GitHub Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-white/[0.08] dark:bg-[#111827] dark:hover:border-white/20"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  LinkedIn
                </span>
                <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-slate-500">
                  ↗
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-[#111827] dark:text-white">
                linkedin.com/in/sokly-lorn
              </h2>
              <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                Connect professionally for quantitative analytics, credit risk, and European mobility updates.
              </p>
            </div>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-white/[0.08] dark:bg-[#111827] dark:hover:border-white/20"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  GitHub
                </span>
                <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-slate-500">
                  ↗
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-[#111827] dark:text-white">
                github.com/sokly-lorn
              </h2>
              <p className="mt-2 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                Explore public repositories including HPC-Dam-Break-2D and ongoing quantitative modelling codebases.
              </p>
            </div>
          </a>
        </div>
      </div>
    </main>
  );
}
