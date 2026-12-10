# Sareegamaa — Sounds of Sarees

Modern luxury Indian saree boutique storefront built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Editorial Home (`/`)** — Split hero showcase, craft highlights strip, curated signature edit grid with instant category & favourites filtering, and asymmetric heritage story section.
- **Collection Catalogue (`/collection`)** — Category tabs (`All`, `Zari accents`, `Contrast colours`, `Favourites`), live keyword search, price sorting, and quick-add controls.
- **Product Details (`/products/[id]`)** — High-resolution `3:4` saree photography, weave provenance & fabric specification tiles, blouse stitching preference selector, persistent favourites, and direct WhatsApp inquiry link.
- **About & Contact (`/about`, `/contact`)** — Heritage story, weave philosophy, concierge contact details, and validated inquiry form.
- **Slide-Over Bag Drawer, Cart & Checkout Preview (`/cart`, `/checkout`)** — Client-side `localStorage` persistence for both shopping bag and saved favourites, quantity controls, and simulated order confirmation.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`app/globals.css`)
- **Typography:** `Cormorant Garamond` & `Inter` via `next/font/google`
- **Icons:** `lucide-react`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

```bash
npm run dev     # Start development server
npm run lint    # Run ESLint
npm run build   # Typecheck & create production build
npm run start   # Serve production build
```

## Project Structure

```text
├── app/
│   ├── about/page.tsx
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── collection/page.tsx
│   ├── contact/page.tsx
│   ├── products/[id]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── cart/
│   ├── layout/
│   ├── products/
│   ├── providers/
│   └── sections/
├── data/products.ts
├── hooks/
├── lib/format.ts
├── public/images/
└── types/product.ts
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new) with the default Next.js settings (`npm run build`).
3. When ready for public search indexing, remove `robots: { index: false, follow: false }` from `app/layout.tsx` and update `app/robots.ts` to allow crawling.
