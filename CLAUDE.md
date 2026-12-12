# Steel & Fabrics website

Marketing site for a steel supply and fabrication business. Next.js 15 (App Router), React 19, TypeScript, plain CSS.

## Commands
- `npm install` — install dependencies
- `npm run dev` — dev server at http://localhost:3000
- `npm run build` / `npm start` — production build and serve
- `npm run typecheck` — TypeScript check

Do not run `npm run build` while `npm run dev` is running: both write to `.next`, and the dev server then
returns HTTP 500 (missing `routes-manifest.json`). Fix: stop the server, delete `.next`, start it again.

The folder path contains `&`, which breaks npm's `.cmd` shims on Windows. Keep scripts in the form
`node node_modules/<package>/...`; do not use bare `next` or `tsc`, or `npx`.

## Layout
- `app/` — routes: home, `about`, `products`, `products/[slug]`, `industries`, `sustainability`, `news`, `contact`
- `app/globals.css` — all styles; colours are CSS variables in `:root`
- `components/` — shared UI. Only `Header`, `Hero`, `Parallax`, `Stats`, `NewsList`, `Jumper` and `ContactForm` are client components
- `lib/content.ts` — all company details, navigation, products, news and stats
- `public/images`, `public/videos` — media

## Conventions
- A new hover effect also needs a touch version in the `(hover: none)` block of `globals.css` (see `TouchHover`).
- Each page banner takes a `scene` prop; scenes live in `components/BannerScene.tsx`. A new product needs a scene named after its slug.
- Home page: the hero is pinned, so every section after it must sit inside `.over-hero`, or the hero will paint over it.
- Scrolling depth: wrap a media layer in `Parallax` inside a positioned parent with `overflow: hidden`. It and the CSS section reveal are off when the visitor prefers reduced motion.
- Edit copy in `lib/content.ts`, not in components (page intros are in each `page.tsx`).
- Add a product by adding one entry to `products`; its detail page is generated automatically.
- Server components by default; add `"use client"` only for state or browser APIs.
- Import with the `@/` alias.

## Content and media rules
- The design is original. Use a large corporate steel site only as a guide to page structure.
- Do not copy another company's logo, text, images or videos. Use only media this business owns or has licensed.

## Before launch
- Replace everything marked `SAMPLE` in `lib/content.ts` (email, phone, address, stats, news).
- Replace the About page text.
- Confirm the business may use the photos in `public/images`, and do not present them as its own premises unless they are; add a hero video (see `public/videos/README.md`).
- The contact form opens the visitor's email app. Add a server action or form service for direct delivery.
