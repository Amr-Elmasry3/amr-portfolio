# Amr Elmasry — Portfolio

Personal portfolio of **Amr Elmasry**, Frontend Developer (React.js & Next.js) based in Mansoura, Egypt.

**Live site:** https://amr-elmasry-portfolio.vercel.app

## About

A ground-up rebuild of my portfolio with a cleaner codebase and the same identity. The site presents who I am, my experience, the technologies I work with, and my projects — and it introduces itself with an original animation system I built: a swarm of cursors that flies across the page and draws, types, and paints every element into place as you scroll.

## Sections

- **Hero** — intro, rotating job titles, and social links
- **About** — bio and stats
- **Experience** — my frontend training at Elmo Tech (Mansoura), working on Baytfolio
- **Skills** — 19 technologies in foldable category groups
- **Projects** — selected work with live demos and source links
- **Contact** — info and a working contact form (EmailJS)

## Highlights

- **Swarm builder animation** — a custom canvas engine (no animation library) that builds each section in view: cursors trace shapes, drag selection boxes, type text character by character, and paint images
- **Bilingual** — English and Arabic with full RTL support (next-intl); English is the default
- **Theming** — dark/light mode plus five switchable accent colors, applied with a native View Transitions wipe
- **Responsive** — from mobile to widescreen

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · next-intl · next-themes · Formik & Yup · EmailJS

## Run locally

```bash
npm install
npm run dev
```

The contact form needs EmailJS keys in `.env.local`:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

## Contact

- Email: amrelmasry66@gmail.com
- LinkedIn: https://www.linkedin.com/in/amr-elmasry66
- GitHub: https://github.com/Amr-Elmasry3
