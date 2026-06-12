# Trinova Creatives

**Consistent Content. Stronger Presence.**

Premium, conversion-focused marketing site for Trinova Creatives — a content
partner helping realtors and real estate teams grow on YouTube with
done-for-you long-form and short-form video content.

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router, fully static)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- TypeScript

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

The project deploys to [Vercel](https://vercel.com) with zero configuration:
import the repository, keep the default Next.js settings, and deploy. Every
route is statically prerendered, so it ships fast by default.

## Brand & Content Configuration

- **Site copy and links** — booking URL, contact email, nav and social links
  live in [`lib/site.ts`](lib/site.ts).
- **Color palette** — defined as Tailwind theme tokens in
  [`app/globals.css`](app/globals.css):
  - Primary `#3F0B14` (Deep Burgundy)
  - Secondary `#0A3045` (Deep Navy)
  - Accent `#B07A5B` (Warm Copper)
  - Background `#FFFFFF` (White)
- **Display font** — the brand font *Asangha Expanded* is a licensed (Canva)
  font with no hosted web version, so the site ships with **Archivo** stretched
  to 125% width as a faithful stand-in. To switch to the real brand font, add
  the licensed font files with `next/font/local` in `app/layout.tsx`, assign it
  to the `--font-archivo` CSS variable (or update the `font-display` utility in
  `app/globals.css`), and remove the Archivo import.
- **Logo** — the TC monogram is an inline SVG in
  [`components/Logo.tsx`](components/Logo.tsx) and `app/icon.svg` (favicon).
  Swap in the official logo assets there when ready.

## Booking Popup

All "Book a Discovery Call" buttons open a popup modal that embeds the Google
Calendar appointment page (`?gv=true` is Google's embed format). A prominent
"Open in new tab" fallback is always shown in the modal header. If the embed
ever renders blank, replace `BOOKING_EMBED_URL` in `lib/site.ts` with the
canonical embed URL from Google Calendar → your appointment schedule →
"Embed on a website".

## Structure

| Section | Component |
| --- | --- |
| Sticky navbar + mobile menu | `components/Navbar.tsx` |
| Hero | `components/Hero.tsx` |
| Why Trinova | `components/WhyTrinova.tsx` |
| Services | `components/Services.tsx` |
| Who We Help | `components/WhoWeHelp.tsx` |
| Results & Benefits (animated stats) | `components/Results.tsx` |
| Testimonials (placeholder quotes) | `components/Testimonials.tsx` |
| FAQ accordion | `components/FAQ.tsx` |
| Discovery call CTA | `components/DiscoveryCTA.tsx` |
| Footer | `components/Footer.tsx` |
| Booking popup modal | `components/BookingProvider.tsx` |
