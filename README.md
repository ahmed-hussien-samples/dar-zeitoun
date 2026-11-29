# Dar Zeitoun: bilingual restaurant site (sample project)

A **sample project** (fictional restaurant, mock data, sample address and prices). Not client work.

Bilingual (English / Arabic with full RTL) landing site with an online menu and a booking form.

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui-style components (Radix Slot, cva) · next-intl · next-themes · zod · Resend (optional)

## Features
- `/en` and `/ar` routes, `dir` and `lang` set per locale, language switch in the header
- Light and dark mode (follows system, toggle in header), one solid primary colour, no gradients
- Menu with category tabs (data in `lib/menu.ts`, copy in `messages/*.json`)
- Booking form: client and server validation with the same zod schema (`lib/booking.ts`)
- Node API route `POST /api/booking` (`app/api/booking/route.ts`): sends email through Resend if `RESEND_API_KEY` is set, otherwise logs it (stub mode)
- SEO: per-locale title/description, canonical + hreflang alternates, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD `Restaurant`, icon

## Run
```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000 (redirects to /en)
npm run build && npm start
```

## Free hosting
Vercel Hobby plan (free) works as is. Set `NEXT_PUBLIC_SITE_URL` to the final URL so sitemap and canonical links are correct. Resend's free tier covers the email (set `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL`).

## Make it yours
Replace the name, copy and menu in `messages/` and `lib/menu.ts`; change the primary colour in `app/globals.css` (`--primary`).
