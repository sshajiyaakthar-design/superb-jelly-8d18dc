# Shajiya Akthar Portfolio

A polished, responsive personal portfolio for Shaik Shajiya Akthar, an Artificial Intelligence & Machine Learning student. The site is designed to help internship and entry-level recruiters quickly understand her interests, technical toolkit, projects, education, certifications, and contact details.

## Technology

- React 19 with TanStack Start and file-based routing
- Vite 7
- Tailwind CSS 4 with a custom CSS design system
- Framer Motion for restrained entrance and scroll animations
- Lucide React for accessible interface icons
- Netlify for deployment

## Project Structure

- `src/components/` — reusable portfolio sections and shared heading component
- `src/data/portfolioData.ts` — navigation, skills, projects, education, certifications, and social links
- `src/routes/index.tsx` — single-page portfolio composition
- `src/styles.css` — global tokens, layout, responsive behavior, and interaction states
- `public/shajiya_akthar_resume.pdf` — downloadable resume

## Run Locally

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

The local Vite server runs on port `3000`. For Netlify feature emulation, use:

```bash
netlify dev --port 8889
```

## Content Updates

Most portfolio content can be updated in `src/data/portfolioData.ts`. The longer About, Hero, and Contact copy lives in the matching components. Replace `public/shajiya_akthar_resume.pdf` with an updated resume while keeping the same filename so every resume link continues to work.
