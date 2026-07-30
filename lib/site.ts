// Central place for business / contact details — edit these in one spot.
export const SITE = {
  name: "Buraq e Taiba",
  legalName: "Buraq e Taiba Travel & Tours (Pvt) Ltd",
  tagline: "Travel & Tours",
  // Use full international format, digits only, for wa.me links.
  whatsappNumber: "923318881035",
  whatsappDisplay: "+92 331 888 1035",
  // Secondary number — shown on footer & contact page.
  phoneDisplay: "+92 331 888 1036",
  phoneHref: "+923318881036",
  email: "buraqetaibatt@gmail.com",
  address: "Office # 25, Hanif Center, SF-10, Block-B, North Nazimabad, Karachi",
  mapsUrl: "https://maps.google.com/?q=Hanif+Center+North+Nazimabad+Karachi",
  hours: "Mon–Sat, 12pm–9pm",
  social: {
    facebook: "https://www.facebook.com/buraqetaibatravels",
    instagram: "https://www.instagram.com/buraqetaiba_travels",
  },
} as const;

/** Build a wa.me deep link with an optional prefilled message. */
export function wa(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Umrah", href: "/umrah" },
  { label: "Hotels", href: "/hotels" },
  { label: "Visa", href: "/visa" },
  { label: "International Tours", href: "/tours" },
  { label: "Insurance", href: "/travel-insurance" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
