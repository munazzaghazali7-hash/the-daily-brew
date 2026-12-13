# The Daily Brew

A fictional neighborhood cafe website and digital menu. It is a portfolio demonstration for independent cafes: a responsive brand site, a phone-friendly menu, and clearly marked placeholders for address, hours, and contact.

This is not a real cafe. Menu items and prices are sample content. Photographs are stock images used for atmosphere.

## Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

Display type is Outfit. Body type is DM Sans. Color tokens live in `app/globals.css`.

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

Open [http://localhost:3000](http://localhost:3000). The menu route is `/menu`, which is the destination a table QR code should use after deployment.

## Routes

- `/` — homepage
- `/menu` — digital menu
- `/our-story` — brand story
- `/visit` — address, hours, and contact placeholders

## Content

Replace demo copy from `data/menu.ts` and `data/site.ts`. See `docs/content-checklist.md` before treating any detail as real.

Do not add a directions link, phone link, email link, or reservation flow until a real destination exists. Generate the menu QR code only after the production URL is known, and point it at `/menu`.

## Photographs

Stock photos from Unsplash, used as concept imagery:

- https://unsplash.com/photos/1495474472287-4d71bcdd2085
- https://unsplash.com/photos/1509042239860-f550ce710b93
- https://unsplash.com/photos/1442512595331-e89e73853f31
- https://unsplash.com/photos/1555507036-ab1f4038808a
- https://unsplash.com/photos/1495214783159-3503fd1b572d
- https://unsplash.com/photos/1541167760496-1628856ab772
- https://unsplash.com/photos/1511920170033-f8396924c348
