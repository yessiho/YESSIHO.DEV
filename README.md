# Yessiho Gbenahon Peter — Portfolio

Built with Next.js 15 (App Router) + Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Click Deploy. No config needed.

## What's inside

- **Interactive project gallery** (`src/components/ProjectGallery.tsx`) — filter
  by category (Product Engineering / Automation & Ops / QA & Testing), switch
  between multiple screenshots per project, click any screenshot to open a
  full-size lightbox.
- **Real screenshots** in `public/projects/` — Emgo Farms, the Vertex
  Financial Platform CI/CD pipeline, the QA & Transaction Testing Tracker,
  and the inventory/sales automation base. Swap or add images there any time;
  just update the `shots` array in `ProjectGallery.tsx` to match.
- **International-facing copy** — timezone (GMT+1) called out instead of
  just the city, "open to remote & international roles" framing throughout.

## Before you deploy

- **Résumé download**: there's no résumé PDF wired up yet. Drop one into
  `/public/resume.pdf` and add a "Download résumé" link in the hero/contact
  section if you want one — ask Claude to wire this up.
- **LinkedIn**: add a link in the hero/contact section if you have one —
  international recruiters usually check for it.
- **Fonts**: this build uses system font stacks so it compiles without
  internet access. On Vercel you have full network access, so if you want
  the original design intent (Space Grotesk for headings, IBM Plex Sans for
  body, IBM Plex Mono for labels), swap `globals.css`'s `--font-*` variables
  back to `next/font/google` imports in `layout.tsx`.
# YESSIHO.DEV
