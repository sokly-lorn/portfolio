"use client";

import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import ProjectCard from "@/components/ProjectCard";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = [
  "All",
  "Financial & Risk Modelling",
  "High-Performance & Scientific Computing",
  "In Progress",
];

function matchesFilter(project: (typeof PROJECTS)[number], filter: FilterValue) {
  if (filter === "All") return true;
  if (filter === "In Progress") return project.status !== "Completed";
  return project.category === filter;
}

export default function ProjectsBrowser() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const filtered = PROJECTS.filter((p) => matchesFilter(p, activeFilter));

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const count = PROJECTS.filter((p) => matchesFilter(p, filter)).length;
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                active
                  ? "border-[#111827] bg-[#111827] text-white dark:border-white dark:bg-white dark:text-[#0B0F17]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                  active
                    ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-[#0B0F17]"
                    : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stacked Full-Width Project Rows */}
      <div className="mt-8 space-y-5">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} defaultExpanded />
        ))}
      </div>
    </div>
  );
}
