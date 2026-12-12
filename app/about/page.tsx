import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeInSection from "@/components/FadeInSection";
import GalleryLightbox from "@/components/GalleryLightbox";
import {
  EDUCATION_ITEMS,
  MOBILITY_JOURNEY,
  PROFILE,
  SCHOLARSHIPS_AND_HONOURS,
  SPOKEN_LANGUAGES,
  TRAINING_AND_LEADERSHIP,
} from "@/data/portfolio";
import { BSC_GRADUATION_PHOTO, JOURNEY_GALLERY } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic journey, BSc Mathematics Highest Honours (4.71/5.00), Erasmus Mundus MATHS-DISC, scholarships, training, and European mobility of Sokly Lorn.",
};

export default function AboutPage() {
  const trainings = TRAINING_AND_LEADERSHIP.filter((t) => t.type === "Training");

  return (
    <main className="bg-[#FAFAFA] py-16 text-[#111827] dark:bg-[#0B0F17] dark:text-[#F3F4F6] sm:py-20">
      <div className="mx-auto max-w-6xl space-y-20 px-5 sm:px-8">
        {/* Header */}
        <section>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            About &amp; International Journey
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl dark:text-white">
            Mathematics, Credit Risk Modelling &amp; European Mobility
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#9CA3AF]">
            From a First-Class / Highest Honours Mathematics degree in Budapest to IFRS 9 credit risk modelling at PwC and Maybank, and now the MATHS-DISC Erasmus Mundus Joint Master in Computational Finance &amp; Circular Economy (Germany → University of Verona, Italy).
          </p>
        </section>

        {/* BSc Graduation Milestone Highlight */}
        <FadeInSection className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#111827]">
          <div className="grid items-center lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative aspect-[4/3] w-full bg-slate-100 lg:h-full lg:min-h-[24rem] dark:bg-slate-900">
              <Image
                src={BSC_GRADUATION_PHOTO.src}
                alt={BSC_GRADUATION_PHOTO.alt}
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div className="p-7 sm:p-10">
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                Academic Milestone · 4.71 / 5.00 GPA
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
                BSc in Mathematics — Excellent with Highest Honours
              </h2>
              <p className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <a
                  href="https://www.bme.hu/en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] dark:decoration-white/25 dark:hover:text-white"
                >
                  Budapest University of Technology and Economics (BME) ↗
                </a>
                {" · "}
                <a
                  href="https://math.bme.hu/?language=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] dark:decoration-white/25 dark:hover:text-white"
                >
                  Institute of Mathematics ↗
                </a>
                {" · Hungary · Aug 2021 – Jun 2024"}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                Completed undergraduate studies in Mathematics under the Stipendium Hungaricum Scholarship, graduating with First-Class / Highest Honours. Bachelor Thesis:{" "}
                <span className="font-semibold italic text-[#111827] dark:text-white">
                  Aggregation Bias in Meta-Analysis
                </span>
                .
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-white/[0.08]">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <p className="font-bold text-[#111827] dark:text-white">
                      {edu.degreeUrl ? (
                        <a
                          href={edu.degreeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-slate-300 underline-offset-2 transition hover:decoration-slate-900 dark:decoration-white/25 dark:hover:decoration-white"
                        >
                          {edu.degree} ↗
                        </a>
                      ) : (
                        edu.degree
                      )}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                      {edu.institutionUrl ? (
                        <a
                          href={edu.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] dark:decoration-white/25 dark:hover:text-white"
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
                            className="underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] dark:decoration-white/25 dark:hover:text-white"
                          >
                            {edu.department} ↗
                          </a>
                        </>
                      )}
                      {" · "}
                      {edu.location}
                    </p>
                    {edu.semesterOne && (
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-[#111827] dark:text-white">
                          {edu.semesterOne.label}:
                        </span>{" "}
                        <a
                          href={edu.semesterOne.universityUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] dark:decoration-white/30 dark:hover:text-white"
                        >
                          {edu.semesterOne.university} ↗
                        </a>{" "}
                        —{" "}
                        {edu.semesterOne.majorUrl ? (
                          <a
                            href={edu.semesterOne.majorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-slate-300 underline-offset-2 transition hover:text-[#111827] dark:decoration-white/30 dark:hover:text-white"
                          >
                            {edu.semesterOne.major} ↗
                          </a>
                        ) : (
                          edu.semesterOne.major
                        )}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Full Scholarships & Academic Honours */}
        <FadeInSection id="honours">
          <div className="mb-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Distinctions
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
              Scholarships &amp; Academic Honours
            </h2>
          </div>

          <div className="space-y-4">
            {SCHOLARSHIPS_AND_HONOURS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-800 dark:bg-white/[0.07] dark:text-slate-200">
                        {item.badge}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.highlight}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#111827] dark:text-white">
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
                    <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {item.issuer}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                      {item.description}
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

        {/* Specialized Training & Languages */}
        <FadeInSection className="space-y-12">
          {/* Training */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Specialized Training
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              Certificates &amp; European Exchanges
            </h2>

            <div className="mt-6 space-y-4">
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
          </div>

          {/* Languages */}
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Communication
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              Languages
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SPOKEN_LANGUAGES.map((lang) => (
                <div
                  key={lang.language}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-white/[0.08] dark:bg-[#111827]/80"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-[#111827] dark:text-white">
                      {lang.language}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {lang.level}
                  </p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#111827] dark:bg-white"
                      style={{ width: `${lang.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>

        {/* International Mobility Route & Visual Gallery */}
        <FadeInSection id="journey">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Budapest → Lithuania → Cambodia → Germany → Verona, Italy
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
                European Mobility &amp; Milestone Gallery
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                Click any photo to open the full lightbox view.
              </p>
            </div>
            <Link
              href="/experience"
              className="text-sm font-semibold text-[#111827] transition hover:text-slate-600 dark:text-white dark:hover:text-slate-300"
            >
              View full experience timeline →
            </Link>
          </div>

          {/* Compact Route Strip */}
          <div className="mb-8 grid gap-3 sm:grid-cols-5">
            {MOBILITY_JOURNEY.map((stop) => (
              <div
                key={stop.step}
                className="rounded-xl border border-slate-200/90 bg-white p-3.5 dark:border-white/[0.08] dark:bg-[#111827]/70"
              >
                <span className="font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  {stop.step} · {stop.period}
                </span>
                <p className="mt-1 text-xs font-bold text-[#111827] dark:text-white">
                  {stop.place}
                </p>
              </div>
            ))}
          </div>

          <GalleryLightbox items={JOURNEY_GALLERY} />
        </FadeInSection>

        {/* Bottom CTA */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-7 dark:border-white/[0.08] dark:bg-[#111827]">
          <div>
            <h2 className="text-xl font-bold text-[#111827] dark:text-white">
              Want a concise summary of my credentials?
            </h2>
            <p className="mt-1 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
              Download my CV or get in touch directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFilename}
              className="inline-flex items-center rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#0B0F17] dark:hover:bg-slate-200"
            >
              Download CV
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition hover:bg-slate-50 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
            >
              Contact Me →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
