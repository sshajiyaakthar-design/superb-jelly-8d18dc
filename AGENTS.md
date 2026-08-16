# AGENTS.md

## Project Overview

This repository contains a single-page student portfolio for Shaik Shajiya Akthar. It presents only the supplied education, projects, certifications, skills, and social details; do not add jobs, clients, metrics, awards, testimonials, or other unverified claims.

## Architecture

- `src/routes/__root.tsx` defines document metadata and global styles.
- `src/routes/index.tsx` composes the portfolio sections in page order.
- `src/components/` contains one component per visible section plus shared UI.
- `src/data/portfolioData.ts` is the primary source for structured content and links.
- `src/styles.css` contains the complete design system and responsive rules.
- `public/shajiya_akthar_resume.pdf` is the stable public resume path.

The application uses TanStack Start on React 19, Vite, Tailwind CSS 4, Framer Motion, and Lucide React. It deploys on Netlify using the settings in `netlify.toml`.

## Conventions

- Keep content factual, student-focused, and recruiter-friendly.
- Keep the palette restrained to neutral surfaces and the existing indigo accent.
- Prefer semantic HTML, visible focus states, and descriptive accessible labels.
- Respect `prefers-reduced-motion` and animate only opacity and transforms.
- Keep external links on HTTPS and use `target="_blank"` with `rel="noreferrer"`.
- Preserve section IDs because navigation and active-section tracking depend on them.
- Store repeatable content in `src/data/portfolioData.ts` instead of duplicating markup.
- Avoid adding a contact form unless a real delivery backend is configured.

## Responsive Design

The CSS intentionally changes composition at `1024px`, `820px`, `640px`, and `360px`. Verify changes against narrow mobile widths and ensure no component introduces horizontal overflow.

## Resume

All resume controls use `/shajiya_akthar_resume.pdf`. Replace the asset in `public/` without changing this filename when a newer resume is available.
