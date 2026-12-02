# Praneet K — Personal Portfolio Website (v2)

Personal developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** based on the [FRD](./FRD).

## Features

- **Hero & Quick Snapshot**: High-contrast intro, availability badge, downloadable PDF resume (`public/Praneet_K_Resume.pdf`), and CLI launch shortcut.
- **About & Credentials**: Career objective, languages (English, Tamil), soft skills, education, Front-End Internship at **Live Stream Technologies**, cybersecurity research publication, and certifications.
- **Filterable Case Studies**: All 5 resume projects (including **Portfolio Website (v1)** archive) with tech-stack filtering, hover previews, SVG architecture artwork, and detailed modal views.
- **Interactive Developer CLI**: Supports `help`, `about`, `projects`, `project <1-5>`, `skills`, `experience`, `publications`, `contact`, `resume`, `theme`, `cursor`, `whoami`, `ls`, and `clear`, with command history and tab autocomplete.
- **Custom Magnetic Cursor**: Morphs over links, buttons, and project cards; automatically disabled on touch devices and when `prefers-reduced-motion` is enabled; toggleable in the navbar.
- **Light & Dark Theme**: Persisted in `localStorage` with accessible contrast.
- **Validated Contact Form + Scope Helper**: Client-side validation, spam honeypot field, quick inquiry pre-fill helper, and Formspree/mailto delivery to `praneetpf@gmail.com`.

## Customization

1. Update personal details, project URLs, phone number, LinkedIn URL, certifications, and optional `formspreeEndpoint` in `src/data/portfolioData.ts`.
2. Replace `public/Praneet_K_Resume.pdf` with your latest resume PDF.

## Scripts

```bash
npm install
npm run dev      # Start local development server
npm test         # Run Vitest + Testing Library suite
npm run build    # Type-check and build production bundle in dist/
```
