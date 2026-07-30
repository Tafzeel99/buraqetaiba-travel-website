// Travel insurance catalogue + detailed plan guides. All content is original.

export type FAQ = { q: string; a: string };

export type InsurancePlan = {
  slug: string;
  name: string;
  region: string; // short label, e.g. "Europe"
  tagline: string;
  iconKey: "shield" | "plane" | "badge" | "globe" | "kaaba" | "clock";
  flags: string[]; // flag emojis shown on the card
  summary: string;
  medicalCover: string; // headline medical cover
  points: string[]; // 3 quick highlights for the card
  overview: string[];
  bestFor: string[];
  covered: string[];
  notCovered: string[];
  durations: string[];
  destinations: string[];
  faqs: FAQ[];
};

const commonDurations = ["7 days", "10 days", "15 days", "21 days", "31 days", "62 days", "92 days", "180 days", "365 days", "Annual multi-trip"];

const commonNotCovered = [
  "Pre-existing medical conditions (unless declared & accepted)",
  "Injuries from extreme sports or reckless activity",
  "Losses due to war, civil unrest or self-inflicted harm",
  "Travel against government or medical advice",
  "Claims without supporting documents or reports",
];

export const insurancePlans: InsurancePlan[] = [
  {
    slug: "schengen-europe",
    name: "Schengen & Europe Travel Insurance",
    region: "Europe",
    tagline: "Visa-compliant cover for all 29 Schengen countries",
    iconKey: "plane",
    flags: ["🇪🇺", "🇫🇷", "🇩🇪", "🇮🇹", "🇪🇸"],
    summary: "Embassy-accepted policy with the required €30,000+ medical cover — issued the same day with a certificate you can submit directly with your Schengen visa file.",
    medicalCover: "€30,000+ medical",
    points: ["€30,000 medical minimum", "Embassy-accepted certificate", "Issued same day"],
    overview: [
      "A Schengen travel insurance policy is mandatory for your visa application — every European consulate requires proof of at least €30,000 in medical and repatriation cover valid across the entire Schengen Area.",
      "Buraq e Taiba issues embassy-compliant certificates instantly, so your visa file is never delayed. Share your travel dates and traveller ages and we confirm the premium within minutes.",
    ],
    bestFor: ["Schengen visa applicants", "Tourists visiting Europe", "Business travellers to the EU", "Students on short courses"],
    covered: [
      "Emergency medical treatment & hospitalisation (€30,000+)",
      "Emergency evacuation & repatriation",
      "Trip cancellation & curtailment",
      "Flight delay & missed departure",
      "Lost, stolen or delayed baggage",
      "24/7 multilingual emergency assistance",
    ],
    notCovered: commonNotCovered,
    durations: commonDurations,
    destinations: ["Schengen Area (29 countries)", "France", "Germany", "Italy", "Spain", "Netherlands", "Greece", "Switzerland", "Austria"],
    faqs: [
      { q: "Is Schengen travel insurance mandatory?", a: "Yes. Every Schengen consulate requires proof of at least €30,000 in medical cover valid across the Schengen Area before they will issue your visa." },
      { q: "Will the certificate be accepted by the embassy?", a: "Yes. We issue policies that meet the exact Schengen requirement, with a certificate formatted for direct submission with your visa file." },
      { q: "How quickly can I get the policy?", a: "Usually the same day — often within an hour on WhatsApp once you share traveller details and dates." },
      { q: "Can I cover my whole family on one policy?", a: "Yes. Family and group policies are available and usually work out cheaper per person." },
    ],
  },
  {
    slug: "worldwide",
    name: "Worldwide Travel Insurance",
    region: "Worldwide",
    tagline: "Comprehensive protection anywhere you travel",
    iconKey: "globe",
    flags: ["🇺🇸", "🇬🇧", "🇨🇦", "🇦🇺"],
    summary: "All-round cover for holidays and business trips across the globe — medical, trip cancellation, baggage and delays, with high medical limits for the USA, Canada and beyond.",
    medicalCover: "Up to $100,000 medical",
    points: ["Global medical cover", "Trip cancellation & delay", "Family & group plans"],
    overview: [
      "Worldwide travel insurance protects you on trips anywhere on the planet, with higher medical limits designed for expensive destinations like the USA and Canada.",
      "Whether it's a family holiday, honeymoon or business trip, one policy covers medical emergencies, cancellations, baggage and delays so a small problem never becomes an expensive one.",
    ],
    bestFor: ["Family holidays", "Honeymoon couples", "Business travellers", "Multi-country tours"],
    covered: [
      "Emergency medical & hospitalisation (up to $100,000)",
      "Emergency evacuation & repatriation",
      "Trip cancellation, interruption & curtailment",
      "Travel & baggage delay compensation",
      "Lost, stolen or damaged baggage",
      "Personal liability & 24/7 assistance",
    ],
    notCovered: commonNotCovered,
    durations: commonDurations,
    destinations: ["Worldwide", "USA", "Canada", "United Kingdom", "Australia", "Far East", "Africa"],
    faqs: [
      { q: "Does worldwide cover include the USA and Canada?", a: "Yes. Our worldwide plans include the USA and Canada with higher medical limits suited to those destinations." },
      { q: "What medical limit should I choose?", a: "For most destinations $50,000 is ample; for the USA/Canada we recommend $100,000. We'll advise based on your trip." },
      { q: "Can I get an annual multi-trip policy?", a: "Yes. If you travel several times a year, an annual multi-trip plan is more economical than buying single-trip cover each time." },
    ],
  },
  {
    slug: "umrah-hajj",
    name: "Umrah & Hajj Travel Insurance",
    region: "Saudi Arabia",
    tagline: "Peace of mind for your sacred journey",
    iconKey: "kaaba",
    flags: ["🇸🇦"],
    summary: "Medical, hospitalisation and repatriation cover for your pilgrimage — Saudi-compliant and designed around the needs of Umrah and Hajj travellers, including seniors.",
    medicalCover: "Saudi-compliant medical",
    points: ["Emergency medical & hospital", "Repatriation cover", "Senior-friendly plans"],
    overview: [
      "While Saudi Arabia includes basic insurance with most Umrah and Hajj visas, we strongly recommend additional medical cover — especially for elderly pilgrims — so any emergency is fully handled.",
      "Our Umrah & Hajj plans cover hospitalisation, emergency treatment and repatriation, letting you focus entirely on your worship with complete peace of mind.",
    ],
    bestFor: ["Umrah pilgrims", "Hajj travellers", "Elderly parents", "Families travelling together"],
    covered: [
      "Emergency medical treatment & hospitalisation",
      "Emergency evacuation & repatriation of remains",
      "Cover for elderly travellers",
      "Loss of passport & travel documents",
      "Baggage loss & delay",
      "24/7 emergency assistance in Saudi Arabia",
    ],
    notCovered: commonNotCovered,
    durations: ["10 days", "15 days", "21 days", "31 days", "45 days", "62 days"],
    destinations: ["Saudi Arabia (Makkah & Madinah)"],
    faqs: [
      { q: "Isn't insurance already included with the Umrah visa?", a: "A basic policy is included with most Umrah/Hajj visas, but its cover is limited. We recommend additional cover — especially for seniors — for full protection." },
      { q: "Are elderly pilgrims covered?", a: "Yes. We have plans designed for older travellers; premiums vary with age and we'll confirm the best option for your group." },
      { q: "What does repatriation cover mean?", a: "It covers the cost of medical evacuation or, in the worst case, returning a traveller home — a critical protection during pilgrimage." },
    ],
  },
  {
    slug: "uae",
    name: "UAE Travel Insurance",
    region: "UAE",
    tagline: "Cover for Dubai, Abu Dhabi & the Emirates",
    iconKey: "shield",
    flags: ["🇦🇪"],
    summary: "Visit-visa-compliant insurance for the UAE — medical cover, trip protection and 24/7 assistance for your Dubai holiday or family visit.",
    medicalCover: "Visa-compliant medical",
    points: ["UAE visa-compliant", "Medical & hospital cover", "Same-day issuance"],
    overview: [
      "The UAE requires valid travel/medical insurance for most visit-visa applications. Our policies meet the requirement and are issued instantly so your visa is never held up.",
      "Beyond the visa, the policy protects you against medical emergencies, delays and baggage issues throughout your stay in Dubai, Abu Dhabi and the wider Emirates.",
    ],
    bestFor: ["UAE visit-visa applicants", "Dubai holidaymakers", "Family visits", "Business travellers"],
    covered: [
      "Emergency medical treatment & hospitalisation",
      "Emergency evacuation & repatriation",
      "Trip cancellation & delay",
      "Lost, stolen or delayed baggage",
      "Loss of passport & documents",
      "24/7 emergency assistance",
    ],
    notCovered: commonNotCovered,
    durations: ["7 days", "10 days", "15 days", "21 days", "31 days", "62 days", "92 days"],
    destinations: ["United Arab Emirates", "Dubai", "Abu Dhabi", "Sharjah"],
    faqs: [
      { q: "Is insurance required for a UAE visit visa?", a: "Most UAE visit-visa applications require valid travel/medical insurance. Our policies meet the requirement and are issued the same day." },
      { q: "How much does UAE travel insurance cost?", a: "It depends on your age and trip length. Short trips are very affordable — share your dates and we'll confirm the premium instantly." },
    ],
  },
  {
    slug: "turkey",
    name: "Turkey Travel Insurance",
    region: "Turkey",
    tagline: "Cover for your Türkiye adventure",
    iconKey: "plane",
    flags: ["🇹🇷"],
    summary: "Travel-visa-compliant insurance for Türkiye — medical cover, trip protection and 24/7 assistance for Istanbul, Cappadocia and beyond.",
    medicalCover: "Visa-compliant medical",
    points: ["Turkey visa-compliant", "Medical & evacuation cover", "Same-day issuance"],
    overview: [
      "Türkiye requires valid travel insurance for visa applications. Our policies meet the requirement and cover you across the country — from Istanbul to Cappadocia and the Mediterranean coast.",
      "You're protected against medical emergencies, trip cancellation, delays and baggage problems throughout your holiday.",
    ],
    bestFor: ["Turkey visa applicants", "Tourists & families", "Honeymoon couples", "Group tours"],
    covered: [
      "Emergency medical treatment & hospitalisation",
      "Emergency evacuation & repatriation",
      "Trip cancellation & curtailment",
      "Flight & baggage delay",
      "Lost or stolen baggage",
      "24/7 emergency assistance",
    ],
    notCovered: commonNotCovered,
    durations: ["7 days", "10 days", "15 days", "21 days", "31 days", "62 days"],
    destinations: ["Türkiye", "Istanbul", "Cappadocia", "Antalya"],
    faqs: [
      { q: "Is travel insurance required for a Turkey visa?", a: "Yes, Türkiye requires valid travel insurance for visa applications. Our policies meet the requirement and are issued quickly." },
      { q: "Does it cover activities like hot-air ballooning?", a: "Standard adventure activities can be covered — tell us your plans and we'll recommend a policy that includes them." },
    ],
  },
  {
    slug: "annual-multi-trip",
    name: "Annual Multi-Trip Insurance",
    region: "Worldwide",
    tagline: "One policy, a whole year of travel",
    iconKey: "clock",
    flags: ["🇺🇸", "🇬🇧", "🇪🇺", "🇦🇪"],
    summary: "Ideal for frequent travellers — a single annual policy covers unlimited trips worldwide, saving you money and paperwork all year round.",
    medicalCover: "Up to $100,000 medical",
    points: ["Unlimited trips per year", "Worldwide medical cover", "Best value for frequent flyers"],
    overview: [
      "If you travel several times a year for business or leisure, an annual multi-trip policy is far more economical than buying single-trip cover each time.",
      "One policy covers unlimited trips (each up to a set number of days) worldwide, with the same comprehensive medical, cancellation and baggage protection.",
    ],
    bestFor: ["Frequent business travellers", "Regular holidaymakers", "Families who travel often", "Traders & consultants"],
    covered: [
      "Emergency medical & hospitalisation (up to $100,000)",
      "Unlimited trips within the policy year",
      "Emergency evacuation & repatriation",
      "Trip cancellation, delay & curtailment",
      "Baggage loss & delay",
      "24/7 worldwide assistance",
    ],
    notCovered: [...commonNotCovered, "Any single trip exceeding the per-trip day limit"],
    durations: ["Annual (unlimited trips)"],
    destinations: ["Worldwide", "Europe-only option available"],
    faqs: [
      { q: "How many trips does an annual policy cover?", a: "Unlimited trips within the policy year, each up to a set maximum length (commonly 30–45 days per trip). We'll confirm the per-trip limit for your plan." },
      { q: "Is it cheaper than single-trip cover?", a: "For three or more trips a year, an annual multi-trip policy is usually significantly cheaper overall." },
    ],
  },
];

export function getInsurancePlan(slug: string) {
  return insurancePlans.find((p) => p.slug === slug);
}
