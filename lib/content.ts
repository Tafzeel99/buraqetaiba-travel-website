import {
  KaabaIcon,
  PassportIcon,
  GlobeIcon,
  PlaneIcon,
  HotelIcon,
  HeadsetIcon,
  ShieldIcon,
  UsersIcon,
  PriceTagIcon,
  WalletIcon,
  BadgeIcon,
  ClockIcon,
  LockIcon,
} from "@/components/Icons";

export const services = [
  {
    icon: KaabaIcon,
    title: "Umrah Packages",
    desc: "Economy to 5-star packages with Haram-view hotels, visas, transport and ziyarat — fully managed.",
    href: "/umrah",
    cta: "View packages",
  },
  {
    icon: PassportIcon,
    title: "Worldwide Visa Services",
    desc: "Saudi, UAE, UK, Schengen and more. Documentation, appointments and follow-up handled by visa experts.",
    href: "/visa",
    cta: "Explore visas",
  },
  {
    icon: GlobeIcon,
    title: "International Tours",
    desc: "Turkey, Dubai, Malaysia, Azerbaijan and beyond — curated family-friendly itineraries with halal options.",
    href: "/tours",
    cta: "Browse tours",
  },
  {
    icon: PlaneIcon,
    title: "Flight Booking",
    desc: "Best fares on PIA, Saudia, Emirates, Qatar & more. Group fares and flexible dates for families.",
    href: "/contact",
    cta: "Get fares",
  },
  {
    icon: HotelIcon,
    title: "Hotel Reservation",
    desc: "Haram-view and city hotels worldwide at negotiated rates — from budget stays to luxury suites.",
    href: "/hotels",
    cta: "Reserve now",
  },
  {
    icon: HeadsetIcon,
    title: "Travel Consultation",
    desc: "Not sure where to start? Talk to a dedicated advisor who plans the whole trip around your budget.",
    href: "/contact",
    cta: "Talk to us",
  },
];

export type Pkg = {
  name: string;
  badge: string;
  badgeGold?: boolean;
  location: string;
  price: string;
  nights: string;
  flight: string;
  hotel: string;
  extra: { label: string; value: string };
  imageLabel: string;
};

export const packages: Pkg[] = [
  {
    name: "Economy Umrah",
    badge: "Best Seller",
    badgeGold: true,
    location: "Makkah & Madinah · 4★ hotels",
    price: "PKR 245k",
    nights: "14 Nights",
    flight: "Return Incl.",
    hotel: "600m Haram",
    extra: { label: "Transport", value: "Included" },
    imageLabel: "Makkah / hotel photo",
  },
  {
    name: "Premium Umrah",
    badge: "Most Popular",
    location: "Makkah & Madinah · 5★ hotels",
    price: "PKR 495k",
    nights: "10 Nights",
    flight: "Direct Incl.",
    hotel: "Haram View",
    extra: { label: "Transport", value: "VIP Coach" },
    imageLabel: "Madinah / hotel photo",
  },
  {
    name: "Ramadan Special",
    badge: "Luxury",
    location: "Last 10 days · 5★ Haram view",
    price: "PKR 720k",
    nights: "12 Nights",
    flight: "Direct Incl.",
    hotel: "Front Haram",
    extra: { label: "Meals", value: "Full Board" },
    imageLabel: "Luxury suite photo",
  },
];

// ── Premium hotels near the Haramain ──────────────────────────────────────
export type Hotel = {
  name: string;
  city: string;
  stars: number;
  distance?: string;
  price?: string;
  tag?: string;
  tagGold?: boolean;
  imageLabel: string;
};

export const hotels: Hotel[] = [
  {
    name: "Makkah Tower",
    city: "Makkah",
    stars: 5,
    price: "PKR 65,450",
    imageLabel: "Makkah Tower",
  },
  {
    name: "Al Safwah Tower 3",
    city: "Makkah",
    stars: 5,
    price: "Contact for price",
    imageLabel: "Al Safwah Tower 3",
  },
  {
    name: "Voco",
    city: "Makkah",
    stars: 5,
    price: "PKR 16,170",
    imageLabel: "Voco Makkah",
  },
  {
    name: "Pullman ZamZam Makkah",
    city: "Makkah",
    stars: 5,
    price: "Contact for price",
    imageLabel: "Pullman ZamZam Makkah",
  },
  {
    name: "Doubletree By Hilton Jabal Omar Makkah",
    city: "Makkah",
    stars: 5,
    price: "Contact for price",
    imageLabel: "Doubletree By Hilton Makkah",
  },
  {
    name: "Anjum Hotel",
    city: "Makkah",
    stars: 5,
    price: "PKR 40,040",
    imageLabel: "Anjum Hotel",
  },
  {
    name: "M Hotel Makkah by Millennium",
    city: "Makkah",
    stars: 5,
    price: "PKR 13,860",
    imageLabel: "M Hotel Makkah",
  },
  {
    name: "Le Meridien Towers Makkah",
    city: "Makkah",
    stars: 5,
    price: "PKR 23,100",
    imageLabel: "Le Meridien Towers Makkah",
  },
  {
    name: "Dar Al Taqwa Hotel",
    city: "Madinah",
    stars: 5,
    price: "Contact for price",
    imageLabel: "Dar Al Taqwa Hotel",
  },
  {
    name: "Anwar Al Madinah Mövenpick",
    city: "Madinah",
    stars: 5,
    price: "PKR 47,355",
    imageLabel: "Anwar Al Madinah Mövenpick",
  },
  {
    name: "Ritz Al Madinah",
    city: "Madinah",
    stars: 4,
    price: "PKR 39,655",
    imageLabel: "Ritz Al Madinah",
  },
  {
    name: "Emaar Grand",
    city: "Makkah",
    stars: 4,
    price: "PKR 23,870",
    imageLabel: "Emaar Grand",
  },
  {
    name: "Grand Zowar",
    city: "Madinah",
    stars: 3,
    price: "PKR 25,795",
    imageLabel: "Grand Zowar",
  },
  {
    name: "Zowar International",
    city: "Madinah",
    stars: 3,
    price: "PKR 29,645",
    imageLabel: "Zowar International",
  },
  {
    name: "Odst Al Madinah",
    city: "Madinah",
    stars: 3,
    price: "PKR 29,645",
    imageLabel: "Odst Al Madinah",
  },
  {
    name: "Diyafat Al Mokhtara",
    city: "Madinah",
    stars: 3,
    price: "PKR 25,795",
    imageLabel: "Diyafat Al Mokhtara",
  },
  {
    name: "Waqf Outhman Bin Affan",
    city: "Madinah",
    stars: 3,
    price: "PKR 31,955",
    imageLabel: "Waqf Outhman Bin Affan",
  },
  {
    name: "Emaar Al Khalil",
    city: "Makkah",
    stars: 3,
    price: "PKR 16,555",
    imageLabel: "Emaar Al Khalil",
  },
  {
    name: "Emaar Al Andalusia",
    city: "Makkah",
    stars: 3,
    price: "PKR 23,100",
    imageLabel: "Emaar Al Andalusia",
  },
  {
    name: "Emaar Worth Elite Hotel",
    city: "Makkah",
    stars: 3,
    price: "PKR 20,405",
    imageLabel: "Emaar Worth Elite Hotel",
  },
  {
    name: "Emaar Al Manar Hotel",
    city: "Makkah",
    stars: 3,
    price: "PKR 23,100",
    imageLabel: "Emaar Al Manar Hotel",
  },
  {
    name: "Kiswah Tower",
    city: "Makkah",
    stars: 3,
    price: "PKR 11,550",
    imageLabel: "Kiswah Tower",
  },
  {
    name: "Saif Al Majd",
    city: "Makkah",
    stars: 3,
    price: "PKR 3,850",
    imageLabel: "Saif Al Majd",
  },
  {
    name: "Jadda al Khalil",
    city: "Makkah",
    stars: 3,
    price: "PKR 10,010",
    imageLabel: "Jadda al Khalil",
  },
  {
    name: "Bullorah al durrah hotel makkah",
    city: "Makkah",
    stars: 3,
    price: "PKR 21,560",
    imageLabel: "Bullorah al durrah hotel makkah",
  },
  {
    name: "Dorrat Al Akhyar",
    city: "Makkah",
    stars: 2,
    price: "PKR 1,925",
    imageLabel: "Dorrat Al Akhyar",
  },
  {
    name: "Gulnar Taiba",
    city: "Madinah",
    stars: 4,
    price: "Contact for price",
    imageLabel: "Gulnar Taiba",
  },
  {
    name: "Rou Taiba",
    city: "Madinah",
    stars: 4,
    price: "Contact for price",
    imageLabel: "Rou Taiba",
  },
  {
    name: "Marjan International",
    city: "Madinah",
    stars: 3,
    price: "Contact for price",
    imageLabel: "Marjan International",
  },
  {
    name: "Al Mokhtara International",
    city: "Madinah",
    stars: 3,
    price: "PKR 28,105",
    imageLabel: "Al Mokhtara International",
  },
];

// ── Trust & benefits band ─────────────────────────────────────────────────
export const benefits = [
  {
    icon: WalletIcon,
    title: "Best Price Guarantee",
    desc: "Transparent, all-inclusive quotes with easy payment plans — no hidden charges.",
  },
  {
    icon: BadgeIcon,
    title: "Instant Confirmation",
    desc: "Verified bookings with vouchers and documents shared straight to your WhatsApp.",
  },
  {
    icon: ClockIcon,
    title: "Flexible & 24/7",
    desc: "Real advisors on call before, during and after your trip — in Urdu and English.",
  },
  {
    icon: LockIcon,
    title: "Trusted & Secure",
    desc: "A fully registered & licensed agency with 12 years and 15,000+ happy travellers.",
  },
];

// ── Popular routes / destinations ─────────────────────────────────────────
export type Destination = {
  name: string;
  country: string;
  from: string;
  tag?: string;
  imageLabel: string;
};

export const destinations: Destination[] = [
  { name: "Dubai", country: "United Arab Emirates", from: "PKR 120k", tag: "Trending", imageLabel: "Dubai skyline" },
  { name: "Istanbul", country: "Türkiye", from: "PKR 185k", tag: "Family Favourite", imageLabel: "Istanbul" },
  { name: "Baku", country: "Azerbaijan", from: "PKR 165k", imageLabel: "Baku" },
  { name: "Kuala Lumpur", country: "Malaysia", from: "PKR 210k", imageLabel: "Kuala Lumpur" },
  { name: "Uzbekistan", country: "Heart of the Silk Road", from: "PKR 287k", tag: "Trending", imageLabel: "Samarkand · Uzbekistan" },
  { name: "Maldives", country: "Honeymoon Special", from: "PKR 320k", tag: "Luxury", imageLabel: "Maldives" },
];

export const whyUs = [
  {
    icon: ShieldIcon,
    title: "Trusted Agency",
    desc: "Fully registered & licensed agency, with a 12-year track record and verified reviews you can check.",
  },
  {
    icon: UsersIcon,
    title: "Experienced Team",
    desc: "Advisors who have personally performed Umrah and know the routes, hotels and seasons inside out.",
  },
  {
    icon: PassportIcon,
    title: "Visa Experts",
    desc: "High approval rates for Saudi, UAE, UK & Schengen visas with complete documentation support.",
  },
  {
    icon: HeadsetIcon,
    title: "24/7 Support",
    desc: "Real humans on WhatsApp before, during and after your trip — in Urdu and English.",
  },
  {
    icon: PriceTagIcon,
    title: "Competitive Pricing",
    desc: "Transparent, all-inclusive pricing with no hidden charges — and easy installment options.",
  },
  {
    icon: KaabaIcon,
    title: "5-Star Experience",
    desc: "From airport pickup to ziyarat, every detail is arranged so you focus only on your worship.",
  },
];

export const stats = [
  { num: "12+", label: "Years of experience" },
  { num: "12K+", label: "Pilgrims served" },
  { num: "99%", label: "Visa success rate" },
  { num: "4.9★", label: "Average rating" },
];

export const testimonials = [
  {
    name: "Imran Sheikh",
    role: "Umrah · Gulshan, Karachi",
    quote:
      "Our family Umrah was flawless. The hotel was steps from the Haram and the team guided us at every step on WhatsApp. May Allah reward them.",
  },
  {
    name: "Ayesha Khan",
    role: "UK Visa · DHA, Karachi",
    quote:
      "Got my UK visit visa approved in record time. They prepared every document and kept me updated. Highly professional and honest people.",
  },
  {
    name: "Bilal Ahmed",
    role: "Turkey Tour · PECHS, Karachi",
    quote:
      "Booked a Turkey tour for 6 family members. Everything from flights to hotels to halal food was perfectly organised. Will book again, in shaa Allah.",
  },
  {
    name: "Fatima Riaz",
    role: "Ramadan Umrah · Nazimabad",
    quote:
      "Transparent pricing, no hidden charges, and they arranged installments for us. The Ramadan package was the best decision of the year.",
  },
];

export const gallery = [
  { label: "Masjid al-Haram, Makkah", span: true, row: true },
  { label: "Masjid an-Nabawi" },
  { label: "5★ Haram-view stay" },
  { label: "Our happy travellers", span: true },
  { label: "Istanbul, Türkiye" },
  { label: "Dubai skyline" },
];

export const faqs = [
  {
    q: "What does an Umrah package include?",
    a: "Our packages typically include the Umrah visa, return flights, hotel accommodation in Makkah & Madinah, airport and inter-city transport, and ziyarat tours. Meal plans and extras vary by package — we'll send you a clear, itemised quote on WhatsApp.",
  },
  {
    q: "How do I get a quote and book?",
    a: "Simply tap any “Chat on WhatsApp” button or fill the contact form. Tell us your dates, budget and number of travellers, and an advisor will send tailored options within the hour during business times.",
  },
  {
    q: "Which visas can you help with?",
    a: "We process Saudi (Umrah & visit), UAE, UK, Schengen, Turkey, Malaysia and many more. Our visa experts handle documentation, appointments and follow-ups to maximise approval chances.",
  },
  {
    q: "Do you offer installment or flexible payments?",
    a: "Yes. For selected packages we offer easy installment plans. Ask your advisor on WhatsApp and we'll structure a plan that works for your family.",
  },
  {
    q: "Are your prices all-inclusive?",
    a: "We believe in transparent pricing with no hidden charges. Every quote clearly lists what's included so you know exactly what you're paying for.",
  },
];
