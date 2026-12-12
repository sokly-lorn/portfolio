import type { Metadata } from "next";
import Link from "next/link";
import FadeInSection from "@/components/FadeInSection";
import {
  EDUCATION_ITEMS,
  PROFILE,
  TRAINING_AND_LEADERSHIP,
  WORK_EXPERIENCE,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Education (MATHS-DISC Erasmus Mundus, Bergische Universität Wuppertal, BME), specialized training, PwC & Maybank work experience, and leadership of Sokly Lorn.",
};

export default function ExperiencePage() {
  const trainings = TRAINING_AND_LEADERSHIP.filter((item) => item.type === "Training");
  const leadership = TRAINING_AND_LEADERSHIP.filter((item) => item.type === "Leadership");

  return (
    <main className="bg-[#FAFAFA] py-16 text-[#111827] dark:bg-[#0B0F17] dark:text-[#F3F4F6] sm:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-5 sm:px-8">
        {/* Header */}
        <section className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-10 lg:flex-row lg:items-end dark:border-white/[0.08]">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
              Academic &amp; Career Timeline
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl dark:text-white">
              Education, Training &amp; Experience
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#9CA3AF]">
              A structured overview of my European academic mobility, specialized training, professional credit risk &amp; analytics roles, and international volunteering.
            </p>
          </div>
          <a
            href={PROFILE.cvPath}
            download={PROFILE.cvFilename}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
          >
            Download Full CV (PDF)
          </a>
        </section>

        {/* 01: Education */}
        <FadeInSection id="education">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            01 · Academic Mobility
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
            Education
          </h2>

          <div className="mt-8 space-y-5">
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 dark:border-white/[0.08] dark:bg-[#111827]/80"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-flex rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200/70 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                      {edu.distinction}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-[#111827] dark:text-white">
                      {edu.degreeUrl ? (
                        <a
                          href={edu.degreeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 underline decoration-slate-300 underline-offset-4 transition hover:decoration-slate-900 dark:decoration-white/25 dark:hover:decoration-white"
                        >
                          <span>{edu.degree}</span>
                          <span aria-hidden="true" className="text-sm font-normal text-slate-500 dark:text-slate-400">↗</span>
                        </a>
                      ) : (
                        edu.degree
                      )}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {edu.institutionUrl ? (
                        <a
                          href={edu.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] hover:decoration-slate-900 dark:decoration-white/25 dark:hover:text-white dark:hover:decoration-white"
                        >
                          {edu.institution} ↗
                        </a>
                      ) : (
                        edu.institution
                      )}
                      {edu.department && edu.departmentUrl && (
                        <>
                          {" · "}
                          <a
                            href={edu.departmentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] hover:decoration-slate-900 dark:decoration-white/25 dark:hover:text-white dark:hover:decoration-white"
                          >
                            {edu.department} ↗
                          </a>
                        </>
                      )}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {edu.location}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                    {edu.period}
                  </span>
                </div>
                {edu.semesterOne && (
                  <div className="mt-4 flex flex-col justify-between gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 sm:flex-row sm:items-center dark:border-white/[0.08] dark:bg-white/[0.03]">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {edu.semesterOne.label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#111827] dark:text-white">
                        <a
                          href={edu.semesterOne.universityUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-slate-300 underline-offset-2 transition hover:decoration-slate-900 dark:decoration-white/30 dark:hover:decoration-white"
                        >
                          {edu.semesterOne.university} ↗
                        </a>
                      </p>
                    </div>
                    <p className="text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF]">
                      Major:{" "}
                      {edu.semesterOne.majorUrl ? (
                        <a
                          href={edu.semesterOne.majorUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#111827] underline decoration-slate-300 underline-offset-2 transition hover:decoration-slate-900 dark:text-white dark:decoration-white/30 dark:hover:decoration-white"
                        >
                          {edu.semesterOne.major} ↗
                        </a>
                      ) : (
                        <span className="font-semibold text-[#111827] dark:text-white">
                          {edu.semesterOne.major}
                        </span>
                      )}
                    </p>
                  </div>
                )}
                <p className="mt-3.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>

        {/* 02: Specialized Training */}
        <FadeInSection id="training">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            02 · Certificates &amp; Exchanges
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
            Specialized Training
          </h2>

          <div className="mt-8 space-y-4">
            {trainings.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {item.organization} · {item.location}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {item.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>

        {/* 03: Work Experience */}
        <FadeInSection id="work">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            03 · Professional Roles
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
            Work Experience
          </h2>

          <div className="mt-8 space-y-6 border-l-2 border-slate-200 pl-6 dark:border-white/10">
            {WORK_EXPERIENCE.map((exp) => (
              <article
                key={exp.id}
                className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80 sm:p-7"
              >
                <span className="absolute -left-[33px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#FAFAFA] bg-[#111827] dark:border-[#0B0F17] dark:bg-white" />
                {exp.progression ? (
                  <>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-[#111827] dark:text-white">
                          {exp.organization}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                          {exp.employmentMeta}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {exp.location}
                        </p>
                      </div>
                      <span className="rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                        {exp.period}
                      </span>
                    </div>

                    {/* LinkedIn-style nested role progression */}
                    <ol className="relative mt-5 ml-1.5 space-y-4 border-l-2 border-slate-200 pl-5 dark:border-white/15">
                      {exp.progression.map((step, stepIdx) => (
                        <li key={step.role} className="relative">
                          <span
                            className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ${
                              stepIdx === 0
                                ? "bg-[#111827] ring-4 ring-slate-100 dark:bg-white dark:ring-white/10"
                                : "bg-slate-400 dark:bg-slate-500"
                            }`}
                          />
                          <p className="text-base font-bold text-[#111827] dark:text-white">
                            {step.role}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                            {step.period} · {step.duration}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-[#111827] dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-slate-600 dark:text-slate-300">
                        {exp.organization} · {exp.location}
                      </p>
                    </div>
                    <span className="rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                      {exp.period}
                    </span>
                  </div>
                )}

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {exp.relatedProjectId && (
                    <Link
                      href={`/projects#${exp.relatedProjectId}`}
                      className="text-xs font-semibold text-[#111827] transition hover:underline dark:text-white"
                    >
                      Related project breakdown →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </FadeInSection>

        {/* 04: Leadership & Volunteering */}
        <FadeInSection id="leadership">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            04 · Community &amp; Service
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
            Leadership &amp; Volunteering
          </h2>

          <div className="mt-8 space-y-4">
            {leadership.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {item.organization} · {item.location}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </main>
  );
}
