"use client";

import { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";

export default function ProjectCard({
  project,
  defaultExpanded = false,
}: {
  project: ProjectItem;
  defaultExpanded?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isInProgress = project.status !== "Completed";

  return (
    <article
      id={project.id}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-white/[0.08] dark:bg-[#111827]/80 dark:hover:border-white/20"
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              isInProgress
                ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/20"
                : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isInProgress ? "bg-amber-500" : "bg-emerald-500"
              }`}
            />
            {project.status}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="mt-4 text-xl font-bold tracking-tight text-[#111827] dark:text-[#F3F4F6]">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
          {project.subtitle}
        </p>

        {/* Summary */}
        <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
          {project.summary}
        </p>

        {/* Expandable Methodology */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 transition hover:text-slate-600 dark:text-slate-200 dark:hover:text-white"
          >
            <span>{expanded ? "Hide methodology" : "View methodology breakdown"}</span>
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {expanded && (
            <ul className="mt-3 space-y-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-[#4B5563] dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-[#9CA3AF]">
              {project.methodology.map((step, index) => (
                <li key={index} className="flex gap-2.5">
                  <span className="mt-0.5 font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer: Tech Badges + Repo Link */}
      <div className="mt-6 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827] transition hover:underline dark:text-white"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18.92-.26 1.9-.38 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.7.41.36.78 1.07.78 2.16v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>{project.repoName ?? "GitHub Repository"}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Enterprise Risk Modelling · PwC Experience
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
