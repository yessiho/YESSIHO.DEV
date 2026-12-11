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

## Before you deploy — fill in the real content

- **Screenshots**: replace the dashed placeholder boxes in `src/app/page.tsx`
  (search for `<Shot label=`) with real `<img>` tags or `next/image`, pointing
  at screenshots you drop into `/public`.
- **Emgo Farms link**: already wired to https://emgo-farms.com — double check
  it's still live.
- **Fonts**: this build uses system font stacks so it compiles without
  internet access. On Vercel you have full network access, so if you want the
  original design intent (Space Grotesk for headings, IBM Plex Sans for body,
  IBM Plex Mono for labels), swap `globals.css`'s `--font-*` variables back to
  `next/font/google` imports in `layout.tsx`. Ask Claude if you want this done
  for you.
- **LinkedIn**: add a link in the hero/contact section if you have one.
