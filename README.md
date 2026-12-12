# Vikash Bharti — Portfolio

A simple, clean, light-mode personal portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS 4** and **lucide-react**.

## Sections

About · Experience (Pazcare) · Projects (with filters) · Skills · Competitive programming · Education & leadership · Contact

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All text, links and numbers live in [`src/app/data.ts`](src/app/data.ts) — edit that file only.

- **Photo:** add a square image at `public/vikash-avatar.jpg` and set `avatar: "/vikash-avatar.jpg"` in `data.ts` (initials are shown until then).
- **Résumé:** replace `public/resume.pdf`.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — no extra settings needed.
