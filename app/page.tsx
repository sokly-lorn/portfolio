import Image from "next/image";
import Link from "next/link";
import CopyEmailButton from "@/components/CopyEmailButton";
import FadeInSection from "@/components/FadeInSection";
import ProjectCard from "@/components/ProjectCard";
import {
  EDUCATION_ITEMS,
  MOBILITY_JOURNEY,
  PROFILE,
  PROJECTS,
  SCHOLARSHIPS_AND_HONOURS,
  TECH_STACK,
  TRAINING_AND_LEADERSHIP,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import { HERO_PORTRAIT } from "@/lib/media";

export default function HomePage() {
  const trainings = TRAINING_AND_LEADERSHIP.filter(
    (item) => item.type === "Training"
  );

  return (
    <main className="bg-[#FAFAFA] text-[#111827] dark:bg-[#0B0F17] dark:text-[#F3F4F6]">
      {/* BLOCK 1: HERO */}
      <section
        id="home"
        className="border-b border-slate-200/70 bg-white dark:border-white/[0.06] dark:bg-[#0B0F17]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            {/* Eyebrow & Location Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">
                {PROFILE.name}
              </p>
              <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {PROFILE.location}
              </span>
            </div>

            {/* Display Headline + Sub-badge */}
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#111827] sm:text-6xl lg:text-[4rem] lg:leading-[1.04] dark:text-white">
              {PROFILE.role}
            </h1>
            <div className="mt-4 inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-100/80 px-3.5 py-1.5 text-sm font-semibold tracking-tight text-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
              {PROFILE.specialty}
            </div>

            {/* Summary */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg sm:leading-8 dark:text-[#9CA3AF]">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFilename}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111827] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#111827] shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/10"
              >
                <span>Explore Projects</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Verified Credentials Quick Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-7 sm:grid-cols-3 dark:border-white/[0.08]">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Industry Role
                </p>
                <p className="mt-1 text-sm font-bold text-[#111827] dark:text-white">
                  PwC · Senior Data Analyst
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Semester 1 (Germany)
                </p>
                <p className="mt-1 text-sm font-bold text-[#111827] dark:text-white">
                  BUW · MSc CSiS
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  MSc Mobility
                </p>
                <p className="mt-1 text-sm font-bold text-[#111827] dark:text-white">
                  Germany → Verona, Italy
                </p>
              </div>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="flex flex-col items-center lg:items-end">
            <div className="relative h-72 w-72 sm:h-88 sm:w-88 lg:h-[24rem] lg:w-[24rem]">
              <div className="absolute -inset-3 rounded-full border border-dashed border-slate-300/80 dark:border-white/15" />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 dark:border-[#111827] dark:bg-slate-900 dark:ring-white/15">
                <Image
                  src={HERO_PORTRAIT.src}
                  alt={HERO_PORTRAIT.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 22rem, 18rem"
                  className={`object-cover ${HERO_PORTRAIT.objectPosition ?? "object-top"}`}
                />
              </div>
            </div>
            <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 lg:text-right">
              MATHS-DISC · Computational Finance &amp; Circular Economy
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 2: EDUCATION & SPECIALIZED TRAINING */}
      <FadeInSection
        id="education"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Academic Foundation
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
              Education &amp; Training
            </h2>
          </div>
          <Link
            href="/experience#education"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
          >
            <span>Full timeline</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Stacked Chronological Rows: Degrees + Specialized Training */}
        <div className="mt-10 space-y-4">
          {EDUCATION_ITEMS.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#111827]/80 dark:hover:border-white/20"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200/70 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                      {edu.distinction}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#111827] sm:text-xl dark:text-white">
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

          {trainings.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-xs transition hover:border-slate-300 sm:px-6 dark:border-white/[0.08] dark:bg-[#111827]/70 dark:hover:border-white/20"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Specialized Training
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#111827] dark:text-white">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                    {item.organization} · {item.location}
                  </p>
                </div>
                <span className="w-fit shrink-0 rounded-md bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                  {item.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeInSection>

      {/* BLOCK 3: SCHOLARSHIPS & ACADEMIC HONOURS STRIP */}
      <FadeInSection
        id="honours"
        className="border-y border-slate-200/70 bg-white py-20 dark:border-white/[0.06] dark:bg-[#0D121C]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Recognition &amp; Merit
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
                Scholarships &amp; Academic Honours
              </h2>
            </div>
            <Link
              href="/about#honours"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
            >
              <span>Full academic profile</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 space-y-3.5">
            {SCHOLARSHIPS_AND_HONOURS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-5 shadow-xs transition duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm sm:px-6 dark:border-white/[0.08] dark:bg-[#111827]/80 dark:hover:border-white/20"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-200/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800 dark:bg-white/[0.08] dark:text-slate-200">
                        {item.badge}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.highlight}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-[#111827] sm:text-lg dark:text-white">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 underline decoration-slate-300 underline-offset-4 transition hover:decoration-slate-900 dark:decoration-white/25 dark:hover:decoration-white"
                        >
                          <span>{item.title}</span>
                          <span aria-hidden="true" className="text-sm font-normal text-slate-500 dark:text-slate-400">↗</span>
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {item.issuer}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                      {item.description}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded-md bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 ring-1 ring-slate-200/80 dark:bg-white/[0.06] dark:text-slate-300 dark:ring-white/10">
                    {item.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* BLOCK 4: SELECTED QUANTITATIVE & FINANCIAL PROJECTS */}
      <FadeInSection
        id="projects"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
      >
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Quantitative Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
                Selected Quantitative &amp; Financial Projects
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                Credit risk frameworks, parallelized PDE simulations, and ongoing statistical &amp; deep learning benchmarks.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
            >
              <span>Filter &amp; explore all projects</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 space-y-4">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* BLOCK 4: EXPERIENCE & INTERNATIONAL MOBILITY SNAPSHOT */}
      <FadeInSection
        id="experience"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
      >
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Career Preview */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  Career Snapshot
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
                  Industry Experience
                </h2>
              </div>
              <Link
                href="/experience"
                className="text-sm font-semibold text-[#111827] transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
              >
                Full timeline →
              </Link>
            </div>

            <div className="mt-8 space-y-5">
              {WORK_EXPERIENCE.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80"
                >
                  {exp.progression ? (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                            {exp.organization}
                          </h3>
                          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                            {exp.employmentMeta} · {exp.location}
                          </p>
                        </div>
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                          {exp.period}
                        </span>
                      </div>

                      <ol className="relative mt-4 ml-1.5 space-y-3 border-l-2 border-slate-200 pl-4 dark:border-white/15">
                        {exp.progression.map((step, stepIdx) => (
                          <li key={step.role} className="relative">
                            <span
                              className={`absolute -left-[21px] top-1.5 h-2 w-2 rounded-full ${
                                stepIdx === 0
                                  ? "bg-[#111827] dark:bg-white"
                                  : "bg-slate-400 dark:bg-slate-500"
                              }`}
                            />
                            <p className="text-sm font-bold text-[#111827] dark:text-white">
                              {step.role}
                            </p>
                            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                              {step.period} · {step.duration}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </>
                  ) : (
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">
                        {exp.period}
                      </span>
                    </div>
                  )}

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* International Mobility Snapshot */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  European &amp; Asian Track
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
                  Mobility Journey
                </h2>
              </div>
              <Link
                href="/about#journey"
                className="text-sm font-semibold text-[#111827] transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
              >
                Photos &amp; story →
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80">
              <ol className="relative space-y-5 border-l border-slate-200 pl-5 dark:border-white/10">
                {MOBILITY_JOURNEY.map((stop) => (
                  <li key={stop.step} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#111827] dark:border-[#111827] dark:bg-white" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#111827] dark:text-white">
                        {stop.place}
                      </p>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {stop.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                      {stop.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </FadeInSection>

      {/* BLOCK 5: TECH STACK & DIRECT CONTACT FOOTER CTA */}
      <FadeInSection
        id="stack"
        className="border-t border-slate-200/70 bg-white py-20 dark:border-white/[0.06] dark:bg-[#0D121C]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Core Toolkit
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
              Technical Stack
            </h2>
          </div>

          <div className="mt-8 space-y-3.5">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-[#FAFAFA] p-5 sm:flex-row sm:items-center sm:px-6 dark:border-white/[0.08] dark:bg-[#111827]/70"
              >
                <h3 className="shrink-0 text-sm font-bold text-[#111827] sm:w-64 dark:text-white">
                  {group.category}
                </h3>
                <div className="flex flex-1 flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Direct Contact Card */}
          <div className="mt-14 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-8 sm:p-10 dark:border-white/10 dark:bg-[#111827]">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                  Direct Contact
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
                  Open to quantitative research &amp; financial modelling conversations
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {PROFILE.locationNote}. Reach out directly via email, LinkedIn, or GitHub.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
                >
                  Email Me
                </a>
                <CopyEmailButton />
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
    </main>
  );
}
