# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build
npm run lint     # ESLint via next lint
npm start        # serve production build
```

Requires Node.js 18.17+.

## Architecture

Next.js 14 App Router site for a Karachi-based travel agency. Every page is designed to drive WhatsApp leads.

**Routing** — `app/` uses file-based routing: `page.tsx`, `about/page.tsx`, `umrah/page.tsx`, `visa/page.tsx`, `tours/page.tsx`, `contact/page.tsx`. The root layout (`app/layout.tsx`) mounts `<Navbar>`, `<Footer>`, `<FloatingWhatsApp>`, and `<ScrollProgress>` globally.

**Content layer** — all editable data lives in two files:
- `lib/site.ts` — business details (`SITE` constant), WhatsApp number, nav links. The `wa(message?)` helper builds `wa.me` deep links; every CTA button calls it.
- `lib/content.ts` — services, packages (`Pkg` type), testimonials, FAQs, gallery entries, and why-us items. Inner pages and home sections import from here.

**Design tokens** — defined once in `tailwind.config.ts` and consumed as Tailwind utilities:
- Colors: `navy-{950–700}`, `royal-{700–400}`, `sky-{400–300}`, `gold-{500–300}`, `ink`/`ink-soft`/`ink-faint`, `surface`, `wa`
- Fonts: `font-display` (Sora), `font-body` (Manrope), `font-arabic` (Amiri)
- Shadows: `shadow-sm2`, `shadow-md2`, `shadow-lg2`, `shadow-glow`, `shadow-gold`, `shadow-wa`

**CSS component classes** (`app/globals.css`) — reusable classes to apply instead of long utility strings:
- Layout: `.container-x`, `.section-pad`
- Glass surfaces: `.glass-dark`, `.glass-light`
- Buttons: `.btn` + modifiers `.btn-primary`, `.btn-wa`, `.btn-gold`, `.btn-ghost`, `.btn-outline`, `.btn-lg`, `.btn-sm`
- Typography: `.eyebrow` (section label above headings), `.eyebrow-gold`
- Dark sections: add `.on-dark` to the section root — it flips text/heading colours for navy backgrounds
- Decorative: `.glow`, `.grid-lines`

**Animation** — `<Reveal>` (`components/Reveal.tsx`) is a Framer Motion scroll-reveal wrapper. Wrap any block with `<Reveal delay={0.1}>` for a fade-up entrance. It automatically disables animations when `prefers-reduced-motion` is set.

**Images** — all image slots currently use `<Placeholder>` (`components/Placeholder.tsx`), a gradient stand-in. Replace with Next.js `<Image src="/images/file.jpg" alt="..." fill className="object-cover" />` when real photos are available. Drop images in `public/images/`.

**Contact form** (`components/ContactForm.tsx`) — validates client-side then opens WhatsApp pre-filled with the visitor's enquiry via `wa()`. No backend or API route is involved.

## Key conventions

- The `clsx()` helper (`lib/clsx.ts`) is a tiny inline className combiner — no `clsx` npm package.
- All icons are inline SVG components exported from `components/Icons.tsx`.
- Page-level metadata is exported from each `page.tsx` using the Next.js `Metadata` API.
- `max-w-content` (1200 px) is the standard content width; always wrap sections in `<div className="container-x">`.
- Section backgrounds alternate: navy (`bg-navy-900 on-dark`) for dark sections, `bg-surface` or `bg-white` for light ones.

## Customisation checklist

| What to change | Where |
|---|---|
| Phone, WhatsApp, email, address, hours, social links | `lib/site.ts` → `SITE` |
| Nav links | `lib/site.ts` → `NAV_LINKS` |
| Services, packages, pricing, testimonials, FAQs, gallery | `lib/content.ts` |
| Brand colours, fonts, shadows | `tailwind.config.ts` |
| Button / glass / eyebrow styles | `app/globals.css` |
| Remote image domains | `next.config.mjs` → `images.remotePatterns` |
