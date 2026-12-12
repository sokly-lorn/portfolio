<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio Project Rules (Permanent)

## 1. Verified Facts Only
- Use ONLY facts, dates, credentials, repositories, and assets explicitly verified by the user or present in the verified portfolio data layer (`data/portfolio.ts`).
- Never invent project metrics, employers, grades, testimonials, awards, or external URLs.

## 2. Strict Privacy Protection
- NEVER include the owner's phone number, street address, birth date, or private repository (`Modelling-Seminar`) anywhere in UI components, metadata, JSON-LD, comments, git-tracked docs, or downloadable files (including `public/Sokly_Lorn_CV.pdf`).

## 3. Approved Location & Contact Details
- Display location strictly as **Based in Germany** (next semester: **University of Verona, Italy**).
- Expose ONLY these contact links:
  - Email: `lornsokly.lee@gmail.com`
  - LinkedIn: `https://www.linkedin.com/in/sokly-lorn/`
  - GitHub: `https://github.com/sokly-lorn`

## 4. Clean Workspace Hygiene
- Do not keep dead template routes or placeholder pages (such as `/blog` or duplicate `page 2.tsx` files).
- Keep `public/images/` organized with web-optimized `.jpg` assets mapped cleanly in `lib/media.ts`, and keep `picture/` free of redundant raw `.HEIC` files after conversion.
