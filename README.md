# Buraq e Taiba — Travel & Tours

A premium, conversion-focused website for **Buraq e Taiba Travel & Tours**
(Karachi, Pakistan), built with **Next.js 14 (App Router)**, **TypeScript**,
**Tailwind CSS** and **Framer Motion**.

Design language: deep-navy luxury, glassmorphism, restrained gold detailing,
clean corporate sans typography (Sora + Manrope, with Amiri for Arabic).
Every page is built to drive **WhatsApp leads**.

---

## Quick start

```bash
# 1. install dependencies
npm install

# 2. run the dev server
npm run dev
# open http://localhost:3000

# 3. production build
npm run build && npm start
```

> Requires Node.js 18.17+ (Node 20 LTS recommended).

---

## Project structure

```
app/
  layout.tsx            Root layout: fonts, metadata, navbar/footer/whatsapp
  globals.css           Tailwind layers + design-system component classes
  page.tsx              Home
  umrah/page.tsx        Umrah Packages
  visa/page.tsx         Visa Services
  tours/page.tsx        International Tours
  about/page.tsx        About Us
  contact/page.tsx      Contact Us
components/
  Navbar, Footer, FloatingWhatsApp, ScrollProgress, Brand
  Reveal                Scroll-reveal wrapper (Framer Motion)
  SectionHeader, PageHero, CtaBand, Placeholder, Icons
  PackageCard, ContactForm, ContactInfo
  home/                 Home-page sections (Hero, Services, …, ContactSection)
lib/
  site.ts               ← EDIT YOUR BUSINESS DETAILS HERE
  content.ts            Services, packages, testimonials, FAQs, gallery data
  clsx.ts               Tiny className helper
public/images/          Drop real photos here (see README inside)
```

---

## Make it yours

| What | Where |
|------|-------|
| WhatsApp number, phone, email, address, hours, socials | `lib/site.ts` |
| Navigation links | `lib/site.ts` → `NAV_LINKS` |
| Services, packages, prices, testimonials, FAQs, gallery | `lib/content.ts` |
| Colors, fonts, shadows, radii | `tailwind.config.ts` |
| Component styles (buttons, glass, eyebrow) | `app/globals.css` |
| Real images | swap `<Placeholder />` for `<Image>` — see `public/images/README.md` |

### WhatsApp links
All CTAs use the `wa()` helper in `lib/site.ts`, which builds
`https://wa.me/<number>?text=<prefilled message>`. Update `whatsappNumber`
(full international format, digits only) in one place and every button updates.

The contact form validates inputs and then **opens WhatsApp pre-filled** with the
visitor's details — turning the form into a direct lead.

---

## Color & type system

- **Navy** grounds (`#060F24` → `#16305F`) for hero, feature and footer sections
- **Royal blue** `#2456E6` primary, **Sky blue** `#4FB7F0` secondary
- **Gold** `#CDA349` used sparingly for accents
- **Surface** `#F4F7FC` / white for content sections
- Fonts: **Sora** (display), **Manrope** (body), **Amiri** (Arabic)

All tokens live in `tailwind.config.ts` and are used as Tailwind utilities
(`bg-navy-900`, `text-royal-600`, `shadow-glow`, `font-display`, …).

---

## Accessibility & performance notes
- Respects `prefers-reduced-motion` (animations disabled when requested).
- Semantic landmarks, labelled controls, keyboard-friendly accordions/carousel.
- Fonts loaded via `next/font` (no layout shift). Swap placeholders for
  `next/image` to get automatic optimisation.
