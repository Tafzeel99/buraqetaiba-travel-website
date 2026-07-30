# Where to put your images

This project ships with tasteful gradient **placeholders** so it looks polished
out of the box — no images required to run it.

When you have real photography, drop files here (e.g. `hero.jpg`, `makkah.jpg`)
and replace the `<Placeholder />` component with Next.js `<Image>`:

```tsx
import Image from "next/image";

// before
<Placeholder tone="dark" label="Makkah / hotel photo" />

// after
<Image src="/images/makkah.jpg" alt="Makkah" fill className="object-cover" />
```

Recommended shots:
- Hero background (Kaaba / Masjid al-Haram at night) — large, ~2000px wide
- Madinah (Masjid an-Nabawi)
- Hotel rooms / Haram-view suites
- Happy travellers / groups
- Tour destinations: Istanbul, Dubai, Kuala Lumpur, Baku, Phuket, Maldives
- Team / office photo for the About page
