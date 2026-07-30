export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
};

export type VisaPlan = {
  duration: string; // e.g. "30 Days"
  title: string; // e.g. "UAE Tourist Visa"
  features: string[];
  price: string; // e.g. "USD 91"
  priceNote?: string; // e.g. "/Per Person"
};

export type VisaDetails = {
  name: string;
  flag: string;
  slug: string;
  type: string;
  processingTime: string;
  validity: string;
  landmarkImage: string;
  documents: string[];
  /** Rich page content – intro + sections */
  pageTitle?: string;
  pageSubtitle?: string;
  intro?: string[];
  pricing?: VisaPlan[];
  sections?: ContentSection[];
};

const defaultDocs = [
  "Original Passport (Minimum 6 months validity)",
  "4 Passport size photographs with white background",
  "CNIC copy (Front & Back)",
  "Bank Statement of the last 6 months (Signed & Stamped)",
  "Account Maintenance Certificate",
  "Confirmed return air ticket",
  "Hotel reservation/accommodation proof",
  "Covering letter stating purpose of visit"
];

/* ------------------------------------------------------------------ */
/*  Per-country rich content                                          */
/* ------------------------------------------------------------------ */

const saudiContent: Pick<VisaDetails, "pageTitle" | "pageSubtitle" | "intro" | "sections" | "type" | "processingTime" | "validity" | "documents"> = {
  pageTitle: "Saudi Arabia Visit Visa",
  pageSubtitle: "Saudi Arabia One Year Multiple Entry Visit Visa from Pakistan – Complete Guide 2026",
  type: "Umrah & Visit Visa",
  processingTime: "3 – 7 Working Days",
  validity: "1 Year (Multiple Entry)",
  documents: [
    "Passport copy",
    "National ID copy",
    "Photograph with white background",
    "Travel itinerary",
    "Hotel reservation or host details",
    "Invitation letter (if applicable)",
    "Proof of relationship for family visits",
  ],
  intro: [
    "Planning frequent travel to Saudi Arabia for family visits, tourism, or business meetings has become easier with the one-year multiple entry visit visa. This long-validity permit allows travelers to enter the Kingdom multiple times within 12 months, making it ideal for those who need flexibility without applying repeatedly.",
    "Whether you want to explore Riyadh's modern attractions, perform Umrah outside Hajj season, or visit relatives, understanding the requirements and documentation process is essential for approval success.",
  ],
  sections: [
    {
      heading: "Benefits of Saudi Arabia One Year Multiple Entry Visa",
      bullets: [
        "Multiple Trips Without Reapplying — You can travel in and out of the Kingdom several times during the validity period without submitting a new application each time.",
        "Longer Stay Duration Per Visit — Most applicants are allowed stays of up to 90 days per entry, depending on approval conditions.",
        "Ideal for Family and Business Travelers — Frequent travelers attending meetings, visiting relatives, or exploring tourist destinations benefit the most.",
        "Convenient Online Application Options — Many applicants can apply through authorized visa service providers, reducing paperwork complexity.",
      ],
    },
    {
      heading: "Eligibility Requirements for Applicants from Pakistan",
      paragraphs: [
        "Travelers applying from Pakistan must meet certain criteria to qualify:",
      ],
      bullets: [
        "Valid passport with at least six months validity",
        "Recent passport-size photographs",
        "Confirmed travel plans or invitation details",
        "Proof of accommodation arrangements",
        "Financial capability evidence",
      ],
    },
    {
      heading: "Sponsor or Invitation (If Required)",
      paragraphs: [
        "For family visit or business purposes, an invitation letter approved by Saudi authorities may be necessary.",
        "Mandatory medical insurance coverage is usually included in the visa fee or required separately.",
      ],
    },
    {
      heading: "Saudi Multiple Entry Visit Visa Types",
      bullets: [
        "Family Visit Permit — For visiting immediate relatives residing in the Kingdom.",
        "Tourist Multiple Entry Authorization — Suitable for leisure travel, sightseeing, and short visits.",
        "Business Visit Document — Issued for meetings, conferences, or commercial activities (not employment).",
      ],
    },
    {
      heading: "Step-by-Step Application Process",
      numbered: [
        "Prepare Required Documents — Ensure all paperwork is complete and accurate before submission.",
        "Submit Online or Through Agency — You can apply independently or via a trusted travel consultant for professional guidance.",
        "Pay Visa Fee — Fees vary depending on nationality, insurance inclusion, and processing speed.",
        "Wait for Processing — Most applications are processed within a few working days, though timelines may vary.",
        "Receive Approval — Once approved, you will receive your visa electronically or stamped in your passport.",
      ],
    },
    {
      heading: "Processing Time and Validity Details",
      bullets: [
        "Standard processing typically ranges from 3 to 7 working days under normal circumstances.",
        "Express services may be available at additional cost through authorized agents.",
        "Valid for one year from issuance date with multiple entries allowed.",
        "Maximum stay per visit usually up to 90 days.",
      ],
    },
    {
      heading: "Visa Fees and Costs",
      paragraphs: ["The total expense depends on several factors:"],
      bullets: [
        "Government charges",
        "Medical insurance coverage",
        "Service fees (if applying through an agency)",
        "Urgent processing options",
      ],
    },
    {
      heading: "Reasons for Visa Rejection",
      paragraphs: ["Understanding common refusal causes helps avoid mistakes:"],
      bullets: [
        "Incomplete documentation",
        "Passport validity issues",
        "Incorrect personal information",
        "Previous overstays or violations",
        "Lack of financial proof",
      ],
    },
    {
      heading: "Travel Tips for First-Time Visitors",
      bullets: [
        "Respect Local Laws and Culture — Saudi Arabia has strict regulations and cultural norms that visitors must follow.",
        "Keep Copies of Documents — Always carry passport copies and visa details during travel.",
        "Plan Accommodation Early — Booking hotels in advance ensures a smoother arrival experience.",
        "Check Entry Rules Before Departure — Regulations may change, so confirm requirements prior to travel.",
      ],
    },
    {
      heading: "Why Choose Professional Visa Assistance",
      paragraphs: ["Many travelers prefer expert support to avoid errors and delays. Our team helps with:"],
      bullets: [
        "Application form completion",
        "Document verification",
        "Appointment scheduling",
        "Status tracking",
        "Faster processing guidance",
      ],
    },
    {
      heading: "FAQs – Saudi Arabia One Year Multiple Entry Visit Visa",
      bullets: [
        "How long can I stay on each visit? — Most travelers can stay up to 90 days per entry, depending on approval conditions.",
        "Can I perform Umrah on this visa? — Yes, Umrah is generally allowed except during Hajj season restrictions.",
        "Is medical insurance mandatory? — Yes, health coverage is usually required and sometimes included in the visa fee.",
        "How many times can I enter within one year? — You can enter multiple times as long as the visa remains valid.",
        "Can I extend my stay? — Extensions depend on Saudi immigration policies and approval conditions.",
        "What is the processing time? — Normal processing typically takes a few working days.",
        "Do I need a sponsor? — It depends on the visa category; family and business visits may require one.",
        "Can I work on a visit visa? — No, employment is strictly prohibited on visitor permits.",
        "Is online application available? — Yes, many applicants can apply digitally through authorized channels.",
        "What happens if my visa is rejected? — You may reapply after correcting the issues that caused refusal.",
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Main visa list                                                    */
/* ------------------------------------------------------------------ */

const dubaiContent: Pick<VisaDetails, "pageTitle" | "pageSubtitle" | "intro" | "sections" | "pricing" | "type" | "processingTime" | "validity" | "documents"> = {
  pageTitle: "Dubai Visit Visa",
  pageSubtitle: "Dubai Visit Visa from Pakistan 2026 – Complete Guide, Requirements, Fees & Application Process",
  type: "Tourist / Visit Visa",
  processingTime: "3 – 7 Working Days",
  validity: "Up to 60 Days",
  documents: [
    "Valid Pakistani passport (min. 6 months validity)",
    "Recent passport-size photograph (white background)",
    "CNIC copy",
    "Confirmed return air ticket",
    "Hotel reservation or invitation letter",
    "Bank statement (last 3–6 months)",
    "Completed visa application form",
  ],
  intro: [
    "A Dubai visit visa allows Pakistani nationals to enter Dubai for tourism, family visits, or short-term business travel. It is an official travel authorization issued by the United Arab Emirates Government.",
    "Whether you want to explore attractions like Burj Khalifa, attend exhibitions, or meet relatives, you must secure this visa before departure. In 2026 the process is faster and more streamlined, with simplified documentation and quicker approvals when handled by an experienced travel partner.",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "UAE Tourist Visa",
      features: [
        "UAE Immigration Fees",
        "Visa Service Charges",
        "All Taxes",
        "Tourist Visa",
        "30 Days Duration Of Stay In UAE",
        "60 Days Validity (Travel Time)",
      ],
      price: "USD 91",
      priceNote: "/Per Person",
    },
    {
      duration: "60 Days",
      title: "UAE Tourist Visa",
      features: [
        "UAE Immigration Fees",
        "Visa Service Charges",
        "All Taxes",
        "Tourist Visa",
        "60 Days Duration Of Stay In UAE",
        "60 Days Validity (Travel Time)",
      ],
      price: "USD 155",
      priceNote: "/Per Person",
    },
  ],
  sections: [
    {
      heading: "Who is Eligible to Apply for a Dubai Tourist Visa from Pakistan?",
      paragraphs: ["Pakistani passport holders can apply for a UAE short-term entry permit if they meet these conditions:"],
      bullets: [
        "Passport valid for at least six months",
        "Confirmed travel arrangements (return flight + accommodation)",
        "Financial evidence or sponsor details",
        "A positive travel history",
      ],
    },
    {
      heading: "Types of Dubai Visit Visas for Pakistani Travelers",
      bullets: [
        "14-Day Dubai Visa — Best for quick visits, business meetings or family gatherings.",
        "30-Day Single Entry Tourist Visa — Suits travelers planning a standard holiday itinerary in Dubai.",
        "60-Day UAE Visit Visa — Ideal for extended stays, exploration or visiting relatives.",
        "Multiple Entry Tourist Visa — For frequent travelers who need several entries within the validity period.",
      ],
    },
    {
      heading: "How to Apply for a Dubai Visit Visa with Buraq e Taiba",
      numbered: [
        "Choose Your Visa Category — We help you select the right visa based on your travel duration and purpose.",
        "Prepare Your Documents — Share clear, updated scans of your documents with our team.",
        "We Submit Your Application — Our visa experts handle the complete submission on your behalf.",
        "Pay the Visa Fee — Complete payment through our secure channels.",
        "We Process & Track — Processing usually takes 3–7 working days while we track your application.",
        "Receive Your e-Visa — Your approved e-visa is delivered directly to you.",
      ],
    },
    {
      heading: "Dubai Visit Visa Processing Time",
      bullets: [
        "Standard processing: 3–5 working days",
        "Express processing: 24–48 hours",
        "Incomplete applications or peak travel seasons can delay approval.",
      ],
    },
    {
      heading: "Common Reasons for Dubai Visa Rejection",
      paragraphs: ["Avoid these frequent mistakes:"],
      bullets: [
        "Missing or incomplete documents",
        "Unclear passport scans",
        "Weak financial proof",
        "Previous immigration violations",
        "Incorrect application details",
      ],
    },
    {
      heading: "Extending a Dubai Visit Visa Inside the UAE",
      paragraphs: ["Visa extensions are available without exiting the country:"],
      bullets: [
        "30-day visa — extend for an additional 30 days",
        "60-day visa — can be extended twice",
        "Always apply for extension before expiry to avoid overstay penalties.",
      ],
    },
    {
      heading: "Travel Requirements After Visa Approval",
      paragraphs: ["Before traveling to the United Arab Emirates, ensure you:"],
      bullets: [
        "Carry a printed visa copy",
        "Confirm your flight reservations",
        "Provide accommodation proof",
        "Follow UAE immigration rules",
      ],
    },
    {
      heading: "Why Dubai is Popular with Pakistani Travelers",
      bullets: [
        "Modern infrastructure and safety",
        "Tax-free shopping opportunities",
        "World-famous attractions",
        "Family-friendly tourism environment",
        "Quick visa processing system",
      ],
    },
    {
      heading: "Tips to Get Dubai Visa Approval Quickly",
      bullets: [
        "Submit complete documentation",
        "Maintain a stable bank balance",
        "Apply through a trusted travel partner",
        "Avoid fake bookings",
        "Apply at least 2–3 weeks in advance",
      ],
    },
    {
      heading: "Is Travel Insurance Necessary for a Dubai Visit Visa?",
      paragraphs: ["Although not mandatory, travel insurance protects you against medical emergencies, flight cancellations and lost luggage. Many of our visa packages can include insurance coverage for added security."],
    },
    {
      heading: "Can You Work on a Dubai Visit Visa?",
      paragraphs: [
        "No, employment on a tourist visa is illegal. To work in Dubai you must obtain a proper employment visa sponsored by a company.",
        "However, you can attend interviews and explore job opportunities during your visit.",
      ],
    },
    {
      heading: "Tips for First-Time Pakistani Travelers",
      bullets: [
        "Respect UAE cultural values",
        "Follow local laws strictly",
        "Avoid carrying restricted items",
        "Dress appropriately in public places",
      ],
    },
    {
      heading: "FAQs – Dubai Visit Visa from Pakistan",
      bullets: [
        "How can Pakistani citizens apply for a Dubai visit visa in 2026? — Simply share your documents with our visa team; we prepare, submit and process the application and keep you updated until approval.",
        "What is the Dubai visa processing time from Pakistan? — Standard processing takes 3–5 working days, while urgent applications can be processed within 24–48 hours.",
        "How much bank balance is required for a Dubai tourist visa? — Applicants should ideally maintain at least PKR 200,000–300,000 to demonstrate financial stability.",
        "Can I apply for a Dubai visa without a sponsor? — Yes, you can apply through our authorized visa service without needing a personal sponsor.",
        "Is the Dubai visit visa open for Pakistani citizens in 2026? — Yes, Dubai visit visas are fully open with updated requirements for Pakistani travelers.",
        "Can I extend my Dubai tourist visa inside the UAE? — Yes, you can extend your visa by paying the applicable extension fee before it expires.",
        "What should I do if my Dubai visa gets rejected? — We help you correct errors and improve documentation, then reapply for better approval chances.",
        "Do I need a return ticket for Dubai visa approval? — Yes, a confirmed return ticket is usually required for visa processing.",
        "Can I convert a visit visa into a work visa in Dubai? — Yes, if you secure employment, your employer can convert your visa into a work permit.",
        "Which Dubai visa type is best for Pakistani tourists? — A 30-day single entry tourist visa remains the most suitable option for most travelers.",
      ],
    },
  ],
};

/* ---- United Kingdom ---- */
const ukContent: Partial<VisaDetails> = {
  pageTitle: "UK Visit Visa",
  pageSubtitle: "UK Visa from Pakistan 2026 — Requirements, Documents & Expert Guide",
  type: "Standard Visitor Visa",
  processingTime: "3 – 4 Weeks (Priority ~5 days)",
  validity: "Up to 6 Months (Long-term 2/5/10 yrs)",
  documents: [
    "Covering Letter",
    "2 Recent Photographs 35mm x 45mm, white background (non-glossy)",
    "Sponsor's passport & valid UK visa copy (if friend/relative resides in UK)",
    "Sponsor's bank statement & job certificate (if sponsor bears expenses)",
    "Personal bank statement of last 6 months",
    "Original CNIC",
    "Original Family 'B' Form (NADRA) — in case of accompanying children",
    "Copy of NTN",
    "Property documents, saving certificates & other proof of financial strength",
  ],
  intro: [
    "The United Kingdom is one of the most sought-after destinations for Pakistani travelers — whether for tourism, visiting family, attending university, or conducting business. Applying for a UK visa from Pakistan is one of the more demanding visa processes in the world, with scrutiny that requires careful documentation and strong financial evidence.",
    "Buraq e Taiba helps Pakistani applicants navigate the UK visa process. With an experienced team of visa consultants in Karachi, we ensure your UK visa application is presented with the strongest possible profile.",
  ],
  sections: [
    {
      heading: "Types of UK Visa for Pakistani Citizens",
      paragraphs: ["The most common type is the UK Standard Visitor Visa, but several other categories are available:"],
      bullets: [
        "Standard Visitor Visa — For tourism, family visits, business meetings (up to 6 months)",
        "Business Visitor Visa — For attending conferences, events or meetings in the UK",
        "Student Visitor Visa — Short-term study or training (up to 30 days under visit visa)",
        "Family Visitor Visa — For visiting spouse, parents or children settled in the UK",
        "Transit Visa (Airside) — For passing through UK airports without entering",
        "Long-Term Visit Visa — Multiple-entry visas valid for 2, 5 or 10 years",
      ],
    },
    {
      heading: "Required Documents — For Business Persons",
      bullets: [
        "Covering Letter",
        "Invitation Letter (if business)",
        "Hotel Reservation",
        "2 Recent Photographs 35mm x 45mm, white background (non-glossy)",
        "Personal bank statement of last 6 months",
        "Copy of personal NTN",
        "Original CNIC",
        "Original Family 'B' Form (NADRA) — in case of accompanying children",
        "NTN, Chamber's Certificate, Import/Export License & Company Registration copies",
        "Company bank statement",
        "Company tax returns of the last 2 years",
        "Email correspondence with the invitee company",
      ],
    },
    {
      heading: "Important Notes",
      bullets: [
        "Visa processing time is 25 to 45 working days",
        "Personal appearance is necessary to submit the passport",
        "In case of visa delay or rejection, the visa fee is non-refundable",
      ],
    },
    {
      heading: "UK Visa Fee from Pakistan 2026",
      paragraphs: [
        "The UK Standard Visitor Visa fee is approximately GBP 115 (around PKR 45,000–50,000 depending on the exchange rate) for a short-stay application. This fee is paid directly to the UK government and is non-refundable regardless of the outcome.",
        "In addition, biometric enrollment at the VFS Pakistan center carries a separate service fee. Priority and super-priority processing are available for higher fees and significantly reduce wait times. Buraq e Taiba provides a complete cost breakdown before you begin your application.",
      ],
    },
    {
      heading: "UK Visa Processing Time from Pakistan",
      paragraphs: [
        "Standard UK visa processing from Pakistan takes approximately 3–4 weeks. Priority service typically reduces this to 5 working days, and super-priority, where available, offers a next-day decision.",
        "We strongly recommend applying at least 6–8 weeks before your intended travel date, especially during peak periods (summer holidays, Eid, December). The UK Home Office does not guarantee processing times and cannot expedite standard applications.",
      ],
    },
    {
      heading: "Common Reasons for UK Visa Rejection from Pakistan",
      bullets: [
        "Insufficient financial evidence or unexplained large deposits in bank statements",
        "Weak ties to Pakistan — the officer is not convinced you will return",
        "Inconsistent information between documents and application form",
        "Lack of travel history — especially for first-time international travelers",
        "Vague travel purpose with no supporting itinerary",
        "Previous UK visa refusal not properly addressed in the new application",
        "Incomplete documentation — a single missing document can result in rejection",
      ],
    },
    {
      heading: "Why Apply for Your UK Visa Through Buraq e Taiba?",
      paragraphs: [
        "Our UK visa consultancy goes beyond collecting documents. Our team analyzes your complete profile — travel history, financial situation, employment status and family ties — and prepares your application to present the strongest possible case to the UK Home Office.",
        "We prepare personalized cover letters, organize financial documents in the format UK visa officers expect, and advise you on how to handle previous refusals. We have helped hundreds of Pakistani families and individuals successfully obtain UK visas.",
      ],
    },
    {
      heading: "Frequently Asked Questions",
      bullets: [
        "What documents are needed for a UK visa from Pakistan? — Key documents include a valid passport, 6-month bank statement, employment letter, return ticket, hotel booking, travel itinerary, CNIC and proof of ties to Pakistan. We provide a personalized checklist based on your profile.",
        "How long does a UK visa take from Pakistan? — Standard processing takes 3–4 weeks. Priority service takes about 5 working days. Apply at least 6–8 weeks before travel.",
        "What is the UK visa approval rate for Pakistan? — The approval rate for Pakistani applicants was approximately 52% in 2024/25. Strong documentation and professional consultancy significantly improve your chances.",
        "How much is the UK visa fee from Pakistan? — The government fee is approximately GBP 115 (PKR 45,000–50,000). Additional VFS service fees and priority processing charges apply. We provide a full cost breakdown upfront.",
        "Can Buraq e Taiba help with UK visa refusal cases? — Yes, we specialize in building stronger reapplication cases for previously refused applicants. Contact us for a consultation.",
      ],
    },
  ],
};

/* ---- Schengen (Europe) ---- */
const schengenContent: Partial<VisaDetails> = {
  pageTitle: "Schengen Visit Visa",
  pageSubtitle: "Schengen (Europe) Visa from Pakistan 2026 — Requirements & Document Guide",
  type: "Schengen Tourist / Visit Visa",
  processingTime: "Minimum 30 Working Days",
  validity: "As per Consulate / Embassy",
  documents: [
    "Passport (min 8 months validity, 3–4 blank pages) with all previous passports",
    "Machine-readable passport (if lost, FIR in English & Urdu required)",
    "Bank statement of last 6 months with up to 7 Lac closing balance per person (signed & stamped)",
    "Account Maintenance Certificate (signed & stamped)",
    "CNIC",
    "3 photos 35x45mm, white background, matte, without glasses, cap, scarf or earrings",
    "FRC",
    "MRC (for child, birth certificate required)",
    "Bona-fide letter, student card & last 3 fee vouchers (for students)",
    "PMDC certificate (if doctor)",
    "Dealership certificate (if dealer)",
    "Form-7 (if landlord)",
  ],
  intro: [
    "A Schengen visa allows Pakistani travelers to visit up to 29 European countries — including France, Germany, Italy, Spain, the Netherlands, Greece and more — on a single permit. It is ideal for tourism, family visits and business across Europe.",
    "Schengen applications require strong financial proof and complete, consistent documentation. Buraq e Taiba prepares your file to meet the strict standards European consulates expect.",
  ],
  sections: [
    {
      heading: "Required Documents — For Salaried Persons",
      bullets: [
        "Job / Employment Letter",
        "Salary slips of the last 3 months",
        "If salary above 50,000/- then NTN and 2 years' tax returns are required",
      ],
    },
    {
      heading: "Required Documents — For Business Persons",
      bullets: [
        "Covering letter on company letterhead (if owner of business)",
        "Partnership deed (if partner)",
        "Visiting card",
        "NTN Certificate",
        "2 years' tax certificate",
      ],
    },
    {
      heading: "Important Notes",
      bullets: [
        "Visa processing time is minimum 30 working days or as per Consulate / Embassy",
        "Visa delay or rejection is completely subject to the Consulate / Embassy",
        "Personal appearance & appointment are mandatory",
      ],
    },
    {
      heading: "Which Schengen Country Should You Apply To?",
      paragraphs: [
        "You should apply at the embassy of the country where you will spend the most time, or your first point of entry if your stay is evenly split. Popular choices for Pakistani travelers include France, Italy, Greece, Spain and the Netherlands.",
        "Buraq e Taiba advises you on the best consulate to apply through based on your itinerary to maximize approval chances.",
      ],
    },
  ],
};

/* ---- Türkiye ---- */
const turkeyContent: Partial<VisaDetails> = {
  pageTitle: "Turkey Visit Visa",
  pageSubtitle: "Turkey Visit Visa from Pakistan 2026 – Complete Guide, Requirements, Fees & Application Process",
  type: "Tourist / Visit Visa",
  processingTime: "10 – 15 Working Days",
  validity: "30 – 90 Days",
  documents: [
    "Passport (minimum 6 months validity)",
    "Visa application form (properly filled)",
    "Biometric photographs (white background)",
    "Flight reservation (round trip)",
    "Hotel booking confirmation",
    "Bank statement (last 6 months)",
    "Travel insurance",
    "Cover letter explaining purpose of visit",
    "Proof of employment (job letter, salary slips)",
  ],
  pricing: [
    {
      duration: "90 Days",
      title: "Turkey Visit Visa",
      features: [
        "Turkey File Preparation Charges",
        "Tourist Visa",
        "Duration of stay in Turkey as per Hotel Booking",
      ],
      price: "USD 53",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "The Turkey visit visa for Pakistani citizens is a short-term travel permit that allows tourism, family visits or business trips for up to 30–90 days. Applicants must submit documents, pay fees and apply through an authorized visa center or embassy.",
    "Turkey ranks among the top destinations for Pakistani tourists thanks to its unique mix of Islamic history, modern attractions and affordable travel costs — from the iconic mosques of Istanbul to the landscapes of Cappadocia and the coastal beauty of Antalya.",
  ],
  sections: [
    {
      heading: "Why Choose Turkey for Tourism in 2026?",
      bullets: [
        "Affordable flight and hotel options",
        "Strong cultural and religious connection",
        "Easy visa process compared to Europe",
        "Family-friendly and halal travel environment",
      ],
    },
    {
      heading: "Types of Turkey Visit Visas",
      bullets: [
        "Tourist Visa — Ideal for vacations and sightseeing",
        "Business Visa — For meetings, exhibitions and conferences",
        "Transit Visa — For short stopovers",
        "Family Visit Visa — For visiting relatives in Turkey",
        "Available as single-entry or multiple-entry visas",
      ],
    },
    {
      heading: "Eligibility Criteria",
      bullets: [
        "Hold a passport valid for at least 6 months",
        "Show financial proof (bank statement)",
        "Provide confirmed travel bookings",
        "Demonstrate employment or business ownership",
        "Have no criminal background",
      ],
    },
    {
      heading: "Additional Documents (Students & Business Owners)",
      bullets: [
        "Students — University letter and sponsor's financial documents",
        "Business Owners — Company registration certificate and tax documents",
      ],
    },
    {
      heading: "How to Apply — Step by Step",
      numbered: [
        "Fill the Online Application — Complete the application on the official Turkish visa system.",
        "Book Appointment — Schedule a visit to the nearest visa application center.",
        "Submit Documents — Submit all required documents along with biometrics.",
        "Pay Visa Fee — Pay the applicable visa and service charges.",
        "Track Your Application — Use your tracking ID to check status online.",
        "Collect Passport — Receive your passport with the visa decision.",
      ],
    },
    {
      heading: "Turkey Visit Visa Fee",
      paragraphs: ["The Turkey visit visa costs approximately PKR 65,000 per person, excluding service charges. Travel insurance and document preparation are additional. Always confirm updated fees before applying."],
    },
    {
      heading: "Processing Time",
      bullets: [
        "Standard: 10–15 working days",
        "Peak travel season: up to 30 days",
        "Apply at least 4 weeks before travel to avoid delays",
      ],
    },
    {
      heading: "Turkey e-Visa Eligibility",
      paragraphs: ["Pakistanis can apply for an eVisa only if they hold a valid visa or residence permit from the US, UK, Schengen or Ireland. Otherwise, you must apply through the Turkish Embassy or an authorized visa application center."],
    },
    {
      heading: "Common Reasons for Turkey Visa Rejection",
      bullets: [
        "Missing or incorrect documents",
        "Insufficient financial proof",
        "Fake hotel or flight bookings",
        "Unclear travel purpose",
        "Weak ties to Pakistan",
      ],
    },
    {
      heading: "How to Increase Approval Chances",
      bullets: [
        "Maintain PKR 3–5 lakh bank balance",
        "Submit genuine bookings",
        "Write a strong cover letter",
        "Show job or business proof",
        "Avoid fake documents",
      ],
    },
    {
      heading: "Best Time to Visit Turkey",
      bullets: [
        "Spring (April–June) — Ideal weather",
        "Summer (July–August) — Busy and expensive",
        "Autumn (Sept–Nov) — Budget-friendly and less crowded",
        "Winter (Dec–Feb) — Snow tourism",
      ],
    },
    {
      heading: "Top Places to Visit in Turkey",
      bullets: [
        "Istanbul — Mosques, bazaars, history",
        "Cappadocia — Hot air balloons",
        "Antalya — Beaches and resorts",
        "Pamukkale — Thermal pools",
      ],
    },
    {
      heading: "FAQs – Turkey Visit Visa from Pakistan",
      bullets: [
        "How much bank balance is required for a Turkey visa? — You should maintain at least PKR 3–5 lakh with a consistent transaction history.",
        "Is the Turkey visa easy to get for Pakistani citizens? — Yes, if you submit accurate documents and meet all requirements.",
        "Can I apply for a Turkey visa without travel history? — Yes, but strong financial proof and documentation are essential.",
        "How long can I stay in Turkey on a visit visa? — You can stay 30–90 days depending on the visa type.",
        "Do I need travel insurance for a Turkey visa? — Yes, travel insurance is mandatory.",
        "Can I extend my Turkey tourist visa? — No, you must leave Turkey and reapply.",
        "Is an interview required for a Turkey visa? — Usually not, but it may be requested in some cases.",
        "What is the success rate of a Turkey visa from Pakistan? — Approval rates are high if documents are complete and genuine.",
        "Can I convert a tourist visa into a work visa in Turkey? — No, you must apply separately for a work visa.",
      ],
    },
  ],
};

/* ---- Malaysia ---- */
const malaysiaContent: Partial<VisaDetails> = {
  pageTitle: "Malaysia Visit Visa",
  pageSubtitle: "Malaysia Visit Visa from Pakistan 2026 – Complete Guide",
  type: "eVisa / Sticker Visa",
  processingTime: "3 – 15 Working Days",
  validity: "3 Months (Stay up to 30 Days)",
  documents: [
    "Passport copy (bio page)",
    "Recent passport-size photograph",
    "Bank statement (last 6 months)",
    "Flight reservation",
    "Hotel booking or invitation letter",
    "CNIC copy",
    "Visa application form",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "Malaysia E-Visa",
      features: ["Immigration Visa Fee", "Service Charges", "All Taxes", "30 Days Duration of Stay", "3 Month Visa Validity (Travel Time)", "Processing 12–15 working days"],
      price: "USD 58",
      priceNote: "/Per Person",
    },
    {
      duration: "30 Days",
      title: "Malaysia Sticker Visa",
      features: ["Malaysian Embassy Visa Fee", "Service Charges", "All Taxes", "30 Days Duration of Stay", "3 Month Visa Validity (Travel Time)", "Processing one working week"],
      price: "USD 44",
      priceNote: "/Per Person",
    },
    {
      duration: "30 Days",
      title: "Malaysia E-Visa Urgent",
      features: ["Malaysian Embassy Visa Fee", "Service Charges", "All Taxes", "30 Days Duration of Stay", "3 Month Visa Validity (Travel Time)", "Processing 3–4 working days"],
      price: "USD 93",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "A Malaysia visit visa allows Pakistani nationals to enter Malaysia for tourism, family visits or short business purposes. You must secure this visa before traveling unless you qualify for special exemptions.",
    "Immigration officers review your travel intent, financial stability and documentation before approval. Buraq e Taiba helps you choose the right category and prepares your application for the smoothest possible process.",
  ],
  sections: [
    {
      heading: "Types of Malaysia Visit Visas",
      bullets: [
        "Tourist Visa — For vacations and sightseeing",
        "Visit Visa (Family/Friends) — For personal visits",
        "Business Visa — For meetings or short-term work",
        "eVisa — Fully online application system (most popular)",
      ],
    },
    {
      heading: "Requirements for 2026",
      bullets: [
        "Valid Pakistani passport (minimum 6 months validity)",
        "Confirmed travel itinerary",
        "Proof of accommodation",
        "Financial evidence",
        "Return ticket",
        "Clean travel history",
      ],
    },
    {
      heading: "How to Apply — Step by Step",
      numbered: [
        "Choose the right visa category",
        "Prepare and scan all required documents",
        "Complete the application form",
        "Pay the visa fee",
        "Submit the application",
        "Receive your visa via email",
      ],
    },
    {
      heading: "Validity & Stay Duration",
      bullets: [
        "Validity: 3 months",
        "Stay duration: up to 30 days",
        "Entry type: single entry",
      ],
    },
    {
      heading: "Common Reasons for Malaysia Visa Rejection",
      bullets: [
        "Incomplete documents",
        "Weak financial proof",
        "Incorrect information",
        "Suspicious travel intent",
        "Poor travel history",
      ],
    },
    {
      heading: "Tips to Increase Approval Chances",
      bullets: [
        "Submit complete documents",
        "Maintain a strong bank balance",
        "Provide clear travel plans",
        "Avoid fake information",
        "Apply early",
      ],
    },
    {
      heading: "Travel Tips for Pakistani Tourists",
      bullets: [
        "Carry a printed visa copy",
        "Keep emergency funds",
        "Follow local laws",
        "Respect cultural norms",
        "Use travel insurance",
      ],
    },
    {
      heading: "FAQs – Malaysia Visit Visa from Pakistan",
      bullets: [
        "Can Pakistani citizens get a Malaysia visa on arrival? — No, Pakistani travelers must apply for a visa before arrival.",
        "Is the Malaysia eVisa easy for Pakistani applicants? — Yes, the online system is simple if you submit correct documents.",
        "How much bank balance is required for a Malaysia visa? — Show sufficient funds covering travel, accommodation and daily expenses.",
        "Can I apply for a Malaysia visa without travel history? — Yes, but strong financial proof and clear travel plans improve approval chances.",
        "What is the fastest way to get a Malaysia visa? — The urgent eVisa with complete documents ensures the fastest processing.",
        "Do I need travel insurance for a Malaysia visa? — It is not mandatory but strongly recommended.",
        "Can I work on a Malaysia visit visa? — No, visit visas do not allow employment.",
        "Is an interview required for a Malaysia visa? — Usually no interview is required for eVisa applications.",
        "Can I reapply after a Malaysia visa rejection? — Yes, after correcting the issues in your previous application.",
        "How early should I apply for a Malaysia visa? — At least 2–3 weeks before your travel date.",
      ],
    },
  ],
};

/* ---- Australia ---- */
const australiaContent: Partial<VisaDetails> = {
  pageTitle: "Australia Tourist Visa",
  pageSubtitle: "Australia Tourist Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "Minimum 30 Working Days",
  validity: "06 Months",
  documents: [
    "Original passport with 8 months validity (attach previous passports if any)",
    "Passport min 8 months validity, 3–4 blank pages with all previous",
    "Bank statement of last 6 months with up to 7 Lac closing balance per person (signed & stamped)",
    "Account Maintenance Certificate (signed & stamped)",
    "CNIC",
    "3 photos 35x45mm white background matte, without glasses, cap, scarf or earrings",
    "FRC",
    "MRC (for child, birth certificate required)",
    "Bona-fide letter, student card & last 3 fee vouchers (for students)",
    "PMDC certificate (if doctor)",
    "Dealership certificate (if dealer)",
    "Form-7 (if landlord)",
  ],
  intro: [
    "Australia is a country and continent surrounded by the Indian and Pacific oceans. Its major cities — Sydney, Brisbane, Melbourne, Perth and Adelaide — are coastal, while its capital Canberra is inland. The country is known for the Sydney Opera House, the Great Barrier Reef, the vast Outback and unique wildlife including kangaroos and platypuses.",
  ],
  sections: [
    {
      heading: "Required Documents — For Salaried Persons",
      bullets: [
        "Job / Employment Letter",
        "Salary slips of the last 3 months",
        "If salary above 50,000/- then NTN and 2 years' tax returns are required",
      ],
    },
    {
      heading: "Required Documents — For Business Persons",
      bullets: [
        "Covering letter on company letterhead (if owner of business)",
        "Partnership deed (if partner)",
        "Visiting card",
        "NTN Certificate",
        "2 years' tax certificate",
      ],
    },
    {
      heading: "Important Notes",
      bullets: [
        "Visa processing time is minimum 30 working days",
        "Visa delay or rejection is completely subject to the Consulate / Embassy",
        "Visa validity 06 months",
      ],
    },
  ],
};

/* ---- Azerbaijan ---- */
const azerbaijanContent: Partial<VisaDetails> = {
  pageTitle: "Azerbaijan Visit Visa",
  pageSubtitle: "Azerbaijan Visit Visa from Pakistan 2026 – Complete Guide for Requirements, Fees, Application & Documents",
  type: "Tourist / Business Visa",
  processingTime: "1 – 5 Working Days",
  validity: "90 Days (Stay up to 30 Days)",
  documents: [
    "Valid passport (minimum 6 months validity)",
    "Passport-size photograph",
    "CNIC copy",
    "Travel itinerary",
    "Hotel booking confirmation",
    "Bank statement (proof of funds)",
    "Email address for e-visa",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "Tourist Visa",
      features: ["30 Days Duration of Stay", "90 Days Validity (Travel Time)", "Processing 4 working days"],
      price: "USD 58",
      priceNote: "/Per Person",
    },
    {
      duration: "30 Days",
      title: "Business Visa",
      features: ["30 Days Duration of Stay", "90 Days Validity (Travel Time)", "Processing 4–5 working days"],
      price: "USD 39",
      priceNote: "/Per Person",
    },
    {
      duration: "30 Days",
      title: "Tourist Visa — Urgent",
      features: ["30 Days Duration of Stay", "90 Days Validity (Travel Time)", "Processing one working day"],
      price: "USD 93",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "An Azerbaijan visit visa allows Pakistani nationals to enter Azerbaijan for tourism, family visits or short business activities. You must obtain this visa before traveling, as it acts as official permission to enter and stay for a limited duration.",
    "Azerbaijan offers a unique blend of Europe and Asia — modern city life alongside rich history — making it an attractive, affordable destination for Pakistani travelers.",
  ],
  sections: [
    {
      heading: "Why Choose Azerbaijan?",
      bullets: [
        "Affordable international travel destination",
        "Easy online visa system",
        "Beautiful attractions like Baku Boulevard and Flame Towers",
        "Growing business opportunities",
      ],
    },
    {
      heading: "Types of Azerbaijan Visit Visas",
      bullets: [
        "E-Visa (ASAN Visa) — Apply online without visiting an embassy; best for tourism and short visits (single-entry)",
        "Sticker Visa (Embassy Visa) — Issued through the embassy; required for longer stays or specific cases",
      ],
    },
    {
      heading: "Eligibility & Requirements",
      bullets: [
        "Valid Pakistani passport",
        "Clear travel purpose",
        "Sufficient funds for the trip",
        "No immigration violations",
      ],
    },
    {
      heading: "Processing Time",
      bullets: [
        "Standard e-visa: 3–5 working days",
        "Urgent e-visa: 24 hours",
        "Embassy visa: 7–15 working days",
      ],
    },
    {
      heading: "Visa on Arrival",
      paragraphs: ["Currently, Pakistani citizens cannot obtain a visa on arrival for Azerbaijan. You must apply and receive approval before traveling."],
    },
    {
      heading: "Common Reasons for Rejection",
      bullets: [
        "Incomplete documents",
        "Insufficient funds",
        "Incorrect information",
        "Weak travel history",
        "Unclear purpose of visit",
      ],
    },
    {
      heading: "Tips to Increase Approval Chances",
      bullets: [
        "Submit accurate and complete documents",
        "Show strong financial proof",
        "Provide confirmed hotel booking",
        "Maintain a clear travel plan",
        "Avoid fake information",
      ],
    },
    {
      heading: "Travel Tips for Pakistani Tourists",
      bullets: [
        "Carry a printed visa copy",
        "Exchange currency before arrival",
        "Respect local culture and laws",
        "Use public transport in Baku",
        "Keep emergency contacts handy",
      ],
    },
    {
      heading: "FAQs – Azerbaijan Visit Visa from Pakistan",
      bullets: [
        "Can Pakistani citizens apply for the Azerbaijan e-visa online? — Yes, through the ASAN Visa system; the process is simple and fast.",
        "What is the validity of the Azerbaijan tourist visa? — Usually valid for 90 days, allowing a stay of up to 30 days.",
        "How long can Pakistanis stay in Azerbaijan? — Most visit visas allow a stay of up to 30 days.",
        "Is travel insurance mandatory for an Azerbaijan visa? — Not always mandatory, but strongly recommended.",
        "Can I extend an Azerbaijan visit visa in Baku? — Generally no; you must exit and reapply if needed.",
        "What is the fastest way to get an Azerbaijan visa? — The urgent e-visa, usually processed within 24 hours.",
        "Do I need a confirmed hotel booking? — Yes, accommodation proof is required during application.",
        "Is a bank statement required? — Yes, a recent bank statement proves your financial stability.",
        "What should I do if my visa gets rejected? — Review the reason, correct mistakes and reapply with complete documents.",
      ],
    },
  ],
};

/* ---- Bahrain ---- */
const bahrainContent: Partial<VisaDetails> = {
  pageTitle: "Bahrain Tourist Visa",
  pageSubtitle: "Bahrain Online Visit Visa from Pakistan — Requirements & Process",
  type: "Tourist Visa",
  processingTime: "Subject to Online Approval",
  validity: "Travel 1 Month, Stay 14 Days",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Account Maintenance Certificate with bank statement (last 6 months)",
    "Valid CNIC copy",
    "2 passport-size photographs, white background (matte finish)",
  ],
  intro: [
    "Bahrain, a nation of more than 30 islands in the Persian Gulf, has been at the center of major trade routes since antiquity. In its capital Manama, the acclaimed Bahrain National Museum showcases artifacts from the ancient Dilmun civilization, while the thriving Bab el-Bahrain souk offers handwoven fabrics, spices and pearls.",
  ],
  sections: [
    {
      heading: "Duration of Stay & Processing",
      bullets: [
        "Visa processing time is subject to online approval",
        "Bahrain online visit visa — travel validity 1 month, stay validity 14 days",
      ],
    },
    {
      heading: "Important Note",
      bullets: ["All visa charges are non-refundable in case of visa rejection or delay."],
    },
  ],
};

/* ---- Canada ---- */
const canadaContent: Partial<VisaDetails> = {
  pageTitle: "Canada Tourist Visa",
  pageSubtitle: "Canada Visitor Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "45 – 50 Working Days",
  validity: "As per Embassy",
  documents: [
    "Original passport (min 6 months validity, at least one blank page)",
    "Copies of all previous passports",
    "1 copy of current passport pages bearing name and picture per applicant",
    "CNIC or Family B form (NADRA) — in case of accompanying children",
    "2 passport-size photos per traveller (max 6 months old, with DOB & name on the back)",
    "Letter of employment (date hired, position, salary, approved leave); housewife/student: husband/father's employment proof",
    "Updated bank statement of last 6 months (personal/company)",
    "Travel plan reservation",
    "Hotel reservation",
    "Any documentation showing your ties to Pakistan",
  ],
  intro: [
    "Canada stretches from the U.S. border in the south to the Arctic Circle in the north and is filled with vibrant cities including multicultural Toronto, French-speaking Montréal and Québec City, coastal Vancouver and Halifax, and the capital Ottawa. It is also crossed by the Rocky Mountains and home to vast protected wilderness.",
  ],
  sections: [
    {
      heading: "Processing Time",
      bullets: ["Visa processing time is 45 to 50 working days."],
    },
    {
      heading: "Important Note",
      bullets: ["All visa charges are non-refundable in case of visa rejection or delay."],
    },
  ],
};

/* ---- Egypt ---- */
const egyptContent: Partial<VisaDetails> = {
  pageTitle: "Egypt Tourist Visa",
  pageSubtitle: "Egypt Tourist Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "25 – 30 Working Days",
  validity: "As per package & hotel booking",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "3 passport-size pictures",
    "Valid CNIC copy",
    "Work proof — Business: NTN, letterhead, visiting card, chamber certificate, tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "Business bank statement of last 6 months (min closing balance PKR 300,000–400,000)",
    "FRC or MRC (marriage registration certificate, if married)",
    "Visa request letter on letterhead",
  ],
  intro: [
    "Egypt, linking northeast Africa with the Middle East, dates to the time of the pharaohs. Millennia-old monuments line the fertile Nile River Valley — including Giza's colossal Pyramids and Great Sphinx, and Luxor's Karnak Temple and Valley of the Kings. The capital Cairo is home to landmarks like the Muhammad Ali Mosque and the Egyptian Museum.",
  ],
  sections: [
    {
      heading: "Duration of Stay & Processing",
      bullets: [
        "Visa stay and validity: as per your package & hotel booking",
        "Visa processing time is 25–30 working days",
      ],
    },
    {
      heading: "Important Note",
      bullets: ["All visa charges are non-refundable in case of visa rejection or delay."],
    },
  ],
};

/* ---- China ---- */
const chinaContent: Partial<VisaDetails> = {
  pageTitle: "China Tourist Visa",
  pageSubtitle: "China Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "4 – 6 Weeks (Repeat 3 – 4 Weeks)",
  validity: "Travel 3 Months, Stay 1 Month",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Account Maintenance Certificate with bank statement of last 6 months (minimum balance 300,000/-)",
    "Two photographs 2x2 with white background (China format, matte finish)",
    "Travel agency undertaking on letterhead",
    "Valid CNIC copy",
    "Police Character Certificate",
    "Request letter for embassy on company letterhead with visiting card",
    "Family details",
  ],
  intro: [
    "China, officially the People's Republic of China, is a vast country in East Asia and the world's most populous nation. It spans 22 provinces, five autonomous regions and four municipalities — Beijing, Tianjin, Shanghai and Chongqing — offering travelers everything from the Great Wall to ultramodern cities.",
  ],
  sections: [
    { heading: "Repeat Tourist Visa", paragraphs: ["For repeat applicants, the Police Character Certificate is not required and processing is usually faster (3–4 weeks). All other documents remain the same."] },
    { heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] },
  ],
};

/* ---- Hong Kong ---- */
const hongKongContent: Partial<VisaDetails> = {
  pageTitle: "Hong Kong Tourist Visa",
  pageSubtitle: "Hong Kong Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "4 – 6 Weeks",
  validity: "As per confirmed ticket",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Account Maintenance Certificate with bank statement of last 6 months (min balance 200,000/- for single person)",
    "Travel agency undertaking on letterhead",
    "Confirmed paid hotel voucher",
    "Confirmed return air ticket",
    "4 passport-size photographs (white background)",
    "Request letter for consulate on company letterhead with visiting card",
    "NTN Certificate",
    "Valid CNIC copy",
  ],
  intro: [
    "Hong Kong, a former British colony in southeastern China, is a vibrant, densely populated global financial center famed for its tower-studded skyline, lively food scene — from Cantonese dim sum to high tea — and world-class shopping.",
  ],
  sections: [
    { heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] },
  ],
};

/* ---- Indonesia ---- */
const indonesiaContent: Partial<VisaDetails> = {
  pageTitle: "Indonesia Visit Visa",
  pageSubtitle: "Indonesia Visit Visa from Pakistan — Complete Guide, Requirements & Fees",
  type: "eVisa / Visit Visa",
  processingTime: "5 – 7 Working Days",
  validity: "Up to 60 Days",
  documents: [
    "Passport scan copy",
    "CNIC photo copy",
    "1 photo with white background",
  ],
  pricing: [
    {
      duration: "As per Hotel Reservation",
      title: "Indonesia Urgent E-Visa",
      features: ["Indonesia Immigration Fees", "Visa Service Charges", "All Taxes", "Stay as per Hotel Reservation", "60 Days Validity (Travel Time)", "Processing 7 working days"],
      price: "USD 91",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "Indonesia is known for its stunning landscapes, rich cultural heritage and vibrant cities — from Bali's serene beaches to the peaks of Java and the underwater wonders of Raja Ampat. Buraq e Taiba makes your travel seamless, starting with an effortless visa application process.",
    "Indonesia offers several types of visit visas depending on your travel purpose. Understanding the differences helps ensure you apply for the right one.",
  ],
  sections: [
    {
      heading: "Types of Indonesia Visit Visas",
      bullets: [
        "Tourist Visa (Single Entry) — Leisure, sightseeing or cultural exploration; up to 60 days",
        "Business Visa (Single Entry) — Business meetings, conferences or professional activities; up to 60 days",
        "Social-Cultural Visa — Visiting friends/relatives or cultural exchange; up to 60 days, extendable",
        "Multiple Entry Visa — For frequent travelers; valid one year, each stay up to 60 days",
      ],
    },
    {
      heading: "Eligibility Criteria",
      bullets: [
        "Passport valid for at least six months with two blank pages",
        "Clear purpose of visit",
        "Proof of sufficient funds (bank statements)",
        "Return or onward ticket",
        "Letter of invitation (for social or business visas)",
        "No criminal record",
      ],
    },
    {
      heading: "Common Reasons for Rejection",
      bullets: ["Incomplete documents", "Insufficient financial proof", "Unclear travel purpose", "Inconsistent information"],
    },
    {
      heading: "FAQs – Indonesia Visit Visa from Pakistan",
      bullets: [
        "Do Pakistanis need an Indonesia visa? — Yes, Pakistani citizens need a visa to enter Indonesia.",
        "Is there a visa on arrival for Pakistanis? — No, Pakistan is not eligible for Indonesia visa on arrival; you must apply beforehand.",
        "How long does processing take from Pakistan? — Typically 5–7 working days, depending on the season and visa type.",
        "What is the best time to visit Indonesia? — May and September offer dry, sunny weather and are considered the best months.",
        "Is accommodation expensive in Indonesia? — No, Indonesia offers many good-value hotels; booking in advance secures the best deals.",
      ],
    },
  ],
};

/* ---- Ireland ---- */
const irelandContent: Partial<VisaDetails> = {
  pageTitle: "Ireland Tourist Visa",
  pageSubtitle: "Ireland Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "3 – 4 Weeks",
  validity: "As per confirmed ticket",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Account Maintenance Certificate with bank statement of last 6 months",
    "Confirmed paid hotel voucher",
    "Confirmed return air ticket",
    "4 recent passport-size photographs",
    "Work proof",
    "Letter from the applicant addressed to the Visa Officer of the Consulate General",
    "Valid CNIC copy",
    "Travel insurance policy or letter",
  ],
  intro: [
    "Ireland's culture has had a significant influence worldwide, especially in literature. Alongside mainstream Western culture, a strong indigenous culture thrives through Gaelic games, Irish music and the Irish language.",
  ],
  sections: [
    { heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] },
  ],
};

/* ---- Japan ---- */
const japanContent: Partial<VisaDetails> = {
  pageTitle: "Japan Tourist Visa",
  pageSubtitle: "Japan Visa from Pakistan 2026 — Tourist Visa Requirements & Complete Guide",
  type: "Temporary Visitor (Tourist)",
  processingTime: "5 – 7 Working Days",
  validity: "15 / 30 Days",
  documents: [
    "Valid Pakistani passport (6 months validity minimum)",
    "Completed Japan visa application form",
    "Recent passport-size photograph (4.5 x 4.5 cm, white background)",
    "CNIC copy",
    "Detailed day-by-day Japan travel itinerary",
    "Confirmed return flight tickets",
    "Hotel bookings for each night of stay",
    "Bank statements (last 3–6 months) showing sufficient funds",
    "Employment letter stating position, salary and approved leave",
    "Income tax returns or salary slips",
    "Business registration & tax returns (if self-employed)",
    "Invitation letter (if visiting a Japanese host or company)",
  ],
  intro: [
    "Japan's extraordinary blend of ultra-modern technology and centuries-old tradition — iconic cherry blossoms, the ancient temples of Kyoto and the organized brilliance of Tokyo — creates a travel experience unlike anywhere else. Buraq e Taiba has built specialized expertise in Japan visa applications from Pakistan.",
    "Japan rewards organized travelers, and the visa process reflects this. The application requires a thorough set of documents, but the process is well-defined. Our consultants guide you through every step, from the itinerary to financial documents, to give your application the best possible chance of approval.",
  ],
  sections: [
    {
      heading: "Japan Visa Types",
      bullets: [
        "Temporary Visitor Visa (Tourist) — Most common; single entry, 15 or 30 days",
        "Multiple Entry Tourist Visa — For repeat travelers; 1–5 year validity",
        "Business Visa — For trade, business meetings or industry events",
        "Student Visa — For study at Japanese institutions",
        "Transit Visa — For brief layovers requiring entry into Japan",
      ],
    },
    {
      heading: "Japan Visa Fee from Pakistan 2026",
      paragraphs: ["The single-entry tourist visa fee is approximately JPY 3,000 (around PKR 6,000–7,000). A multiple-entry visa costs approximately JPY 6,000. Our service fee covers document compilation, form completion and submission on your behalf."],
    },
    {
      heading: "Tips for a Successful Application",
      bullets: [
        "Your itinerary must be detailed — officers review day-by-day plans carefully",
        "Bank balance should clearly reflect your travel budget (ideally PKR 500,000+ per person)",
        "Provide 6 months of bank statements, not just the most recent month",
        "Hotel bookings must cover every night — gaps raise flags",
        "A letter of purpose explaining your visit is strongly recommended",
        "Previous international travel history significantly helps",
      ],
    },
    {
      heading: "FAQs – Japan Visa from Pakistan",
      bullets: [
        "Is the Japan visa hard to get from Pakistan? — It requires thorough documentation but is achievable with proper preparation; our consultancy guides you through every requirement.",
        "How much is the Japan visa fee? — Single-entry approximately PKR 6,000–7,000 (JPY 3,000); multiple-entry approximately PKR 12,000 (JPY 6,000).",
        "How long does processing take? — Typically 5–7 working days. Apply at least 3–4 weeks before travel.",
      ],
    },
  ],
};

/* ---- Jordan ---- */
const jordanContent: Partial<VisaDetails> = {
  pageTitle: "Jordan Tourist Visa",
  pageSubtitle: "Jordan Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "12 – 15 Working Days",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background)",
    "Valid CNIC copy",
  ],
  intro: [
    "The Hashemite Kingdom of Jordan sits at the crossroads of the Holy Land, rich in history and home to wonders like Petra and the Dead Sea — a fascinating destination for travelers from Pakistan.",
  ],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Kazakhstan ---- */
const kazakhstanContent: Partial<VisaDetails> = {
  pageTitle: "Kazakhstan Tourist Visa",
  pageSubtitle: "Kazakhstan Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "4 – 6 Working Days",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "One passport-size picture with blue or white background",
    "Valid CNIC copy",
  ],
  intro: ["Kazakhstan is the largest of the former Soviet republics — a geographically diverse land of grassland, semi-desert and mountains, with modern cities and rich Central Asian culture."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Kenya ---- */
const kenyaContent: Partial<VisaDetails> = {
  pageTitle: "Kenya Tourist Visa",
  pageSubtitle: "Kenya Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "4 – 6 Working Days",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background)",
    "Valid CNIC copy",
    "FRC or MRC (if family)",
    "Applicant mobile number",
  ],
  intro: ["Kenya, an East African nation on the equator, is famed for its tropical coastline on the Indian Ocean and world-renowned safari wildlife."],
  sections: [],
};

/* ---- Kyrgyzstan ---- */
const kyrgyzstanContent: Partial<VisaDetails> = {
  pageTitle: "Kyrgyzstan Tourist Visa",
  pageSubtitle: "Kyrgyzstan Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 – 20 Working Days",
  validity: "1 Month",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background, 35x45 mm)",
    "Valid CNIC copy",
  ],
  intro: ["Kyrgyzstan, a Central Asian state bordering China, became independent in 1991 and is known for its stunning mountains, lakes and nomadic heritage."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Mauritius ---- */
const mauritiusContent: Partial<VisaDetails> = {
  pageTitle: "Mauritius Tourist Visa",
  pageSubtitle: "Mauritius Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 Working Days",
  validity: "Travel 3 Months, Stay 1 Month",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "2 passport-size photographs (white background, matte finish)",
    "Valid CNIC copy",
    "Account Maintenance Certificate with bank statement of last 6 months",
    "Work proof — Business: NTN, letterhead, visiting card, chamber/tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "Confirmed hotel itinerary",
    "Confirmed ticket itinerary",
    "Request letter for embassy on company letterhead with visiting card",
  ],
  intro: ["Mauritius, a volcanic island nation in the Indian Ocean, is famed for its beaches, lagoons, reefs and lush mountainous interior — a top relaxed-island escape."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Myanmar ---- */
const myanmarContent: Partial<VisaDetails> = {
  pageTitle: "Myanmar Tourist Visa",
  pageSubtitle: "Myanmar Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 – 20 Working Days",
  validity: "Travel 3 Months, Stay 1 Month",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background, 4.8x3.8 cm)",
    "Valid CNIC copy",
    "Work proof — Business: NTN, letterhead, visiting card, chamber/tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "FRC or MRC (if family)",
  ],
  intro: ["Myanmar (Burma) is a culturally rich Southeast Asian country, home to a striking array of ethnic groups and famous for its golden pagodas and ancient temples."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Nepal ---- */
const nepalContent: Partial<VisaDetails> = {
  pageTitle: "Nepal Tourist Visa",
  pageSubtitle: "Nepal Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "7 Working Days",
  validity: "Travel 1 Month, Stay 14 Days",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Account Maintenance Certificate with bank statement of last 6 months",
    "Four photographs with white background (matte finish)",
    "Company request letter, or a simple business request letter",
    "Valid CNIC copy",
  ],
  intro: ["Nepal, a landlocked country in the Himalayas bordered by China and India, is a world-famous destination for trekking, mountains and rich spiritual heritage."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- New Zealand ---- */
const newZealandContent: Partial<VisaDetails> = {
  pageTitle: "New Zealand Tourist Visa",
  pageSubtitle: "New Zealand Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "75 Days",
  validity: "As per confirmed ticket & hotel booking",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Valid CNIC copy",
    "4 passport-size photographs (white background, matte finish)",
    "Account Maintenance Certificate with bank statement of last 6 months (min closing balance PKR 400,000–500,000)",
    "Work proof — Business: NTN, letterhead, visiting card, chamber/tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "Letter from the applicant addressed to the Visa Officer of the Consulate General",
    "FRC or MRC (if married)",
    "Polio vaccination card",
    "Travel insurance policy or letter",
    "Confirmed hotel itinerary",
    "Confirmed ticket itinerary",
  ],
  intro: ["New Zealand is a sovereign island country in the southwestern Pacific, comprising the North and South Islands and around 600 smaller islands — celebrated for its dramatic natural beauty."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Oman ---- */
const omanContent: Partial<VisaDetails> = {
  pageTitle: "Oman Tourist Visa",
  pageSubtitle: "Oman Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 Days",
  validity: "10 or 30 Days",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Four passport-size pictures with blue background",
    "Valid CNIC copy",
  ],
  intro: ["Oman, on the Arabian Peninsula, blends dramatic desert, oasis valleys and long coastlines with the contemporary capital Muscat and its grand mosque and historic souks."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Philippines ---- */
const philippinesContent: Partial<VisaDetails> = {
  pageTitle: "Philippines Tourist Visa",
  pageSubtitle: "Philippines Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 – 20 Working Days",
  validity: "Depends on hotel booking",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "4 photographs (35x45) with white background",
    "Valid CNIC copy",
    "Account Maintenance Certificate with bank statement of last 6 months (min closing balance PKR 300,000 for single person)",
    "Work proof — Business: NTN, letterhead, visiting card, chamber/tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "Police character certificate (attested from Ministry of Foreign Affairs)",
    "FRC or MRC (if married)",
  ],
  intro: ["The Philippines is a Southeast Asian archipelago of more than 7,000 islands, famed for white-sand beaches, clear waters and warm hospitality."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Qatar ---- */
const qatarContent: Partial<VisaDetails> = {
  pageTitle: "Qatar Visit Visa",
  pageSubtitle: "Qatar Visa from Pakistan — Requirements & Document Guide",
  type: "Visit Visa",
  processingTime: "1 Month",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Four passport-size pictures with blue background",
    "Valid CNIC copy",
  ],
  intro: ["Qatar is a peninsular Arab country on the Persian Gulf, with the capital Doha known for futuristic skyscrapers, the Museum of Islamic Art and a scenic Corniche waterfront."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Russia ---- */
const russiaContent: Partial<VisaDetails> = {
  pageTitle: "Russia Tourist Visa",
  pageSubtitle: "Russia Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "5 – 15 Days (by option)",
  validity: "As per confirmed ticket",
  documents: [
    "Passport valid for at least 6 months after intended departure from Russia",
    "Two passport-size photos signed on the back",
    "Tour group / cruise: letter from the tour company confirming itinerary with authorized Russian travel company reference & confirmation number",
    "Individual travel: confirmation of hotel arrangements from an authorized travel company, and air tickets showing reference/PNR and confirmation number",
  ],
  intro: ["Russia, the world's largest country, offers travelers a wealth of history and culture — from Moscow's Red Square to the palaces of St. Petersburg."],
  sections: [
    {
      heading: "Visa Fees & Options",
      bullets: [
        "Single entry / transit — Rs. 20,000 (issued in 10–15 days)",
        "Single entry / transit URGENT — Rs. 30,000 (issued in 5–7 days)",
        "Double / multiple entry — Rs. 38,000 (issued in 10–15 days)",
        "Double / multiple entry URGENT — Rs. 48,000 (issued in 5–7 days)",
      ],
    },
    { heading: "Important Note", bullets: ["The fee is paid in cash in Pakistani rupees at the time of submitting the application. All charges are non-refundable in case of rejection or delay."] },
  ],
};

/* ---- Rwanda ---- */
const rwandaContent: Partial<VisaDetails> = {
  pageTitle: "Rwanda Tourist Visa",
  pageSubtitle: "Rwanda Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 Working Days",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background)",
    "Valid CNIC copy",
    "MRC (if married) or FRC",
  ],
  intro: ["Rwanda, in east-central Africa, is a land of steep mountains and deep valleys — home to Lake Kivu and the Virunga Mountains, famous for mountain gorilla trekking."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Singapore ---- */
const singaporeContent: Partial<VisaDetails> = {
  pageTitle: "Singapore Visit Visa",
  pageSubtitle: "Singapore Visit Visa from Pakistan — Complete Guide, Requirements & Fees",
  type: "eVisa / Visit Visa",
  processingTime: "8 – 10 Working Days",
  validity: "30 Days (60 days travel time)",
  documents: [
    "Passport scan copy",
    "1 passport-size photo (scan copy)",
    "CNIC photo copy",
    "Passport sign page",
    "Bank statement",
    "Employment letter",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "Singapore E-Visa",
      features: ["Singapore Visa Fees", "Visa Service Charges", "All Taxes", "30 Days Duration of Stay", "60 Days Validity (Travel Time) — Subject to Immigration", "Processing 8–10 working days"],
      price: "USD 46",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "Buraq e Taiba provides seamless, hassle-free assistance for your Singapore visit visa. Our expert team ensures you meet all requirements and receive the best guidance throughout the application process.",
    "A Singapore visit visa (short-term visa) allows travelers to enter Singapore for tourism, business or social visits. It is usually valid for 30 days and typically issued as a single-entry visa, though multiple-entry visas are available for eligible applicants.",
  ],
  sections: [
    {
      heading: "Types of Singapore Visit Visas",
      bullets: [
        "Tourist Visa — Leisure, sightseeing or visiting friends and family",
        "Business Visa — Meetings, conferences or professional engagements",
        "Social Visit Visa — Visiting relatives or friends residing in Singapore",
      ],
    },
    {
      heading: "Eligibility Criteria",
      bullets: [
        "Passport valid for at least six months beyond your intended stay",
        "Demonstrate sufficient financial means",
        "Clear and legitimate purpose of visit",
        "Confirmed return or onward ticket",
        "Clean criminal record",
      ],
    },
    {
      heading: "Important Note",
      bullets: ["Visa approval is subject to Singapore Immigration. The visa fee is non-refundable in any case, including rejection or delay."],
    },
    {
      heading: "FAQs – Singapore Visit Visa from Pakistan",
      bullets: [
        "Can I extend my Singapore visit visa? — In some cases, yes, through the Singapore Immigration & Checkpoints Authority (ICA).",
        "Can I work on a visit visa? — No, a visit visa does not permit employment; you need a work visa or permit.",
        "How soon should I apply? — At least four weeks before your intended travel date.",
        "Can I apply without a bank statement? — No, a bank statement is essential to prove sufficient financial means.",
        "Which visa is best for Singapore? — Tourist visa for leisure, business visa for meetings, social visit visa for visiting friends/family.",
      ],
    },
  ],
};

/* ---- South Africa ---- */
const southAfricaContent: Partial<VisaDetails> = {
  pageTitle: "South Africa Tourist Visa",
  pageSubtitle: "South Africa Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "20 – 25 Days",
  validity: "Depends on booking",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Four passport-size pictures (white background, matte finish)",
    "Valid CNIC copy",
    "Account Maintenance Certificate with bank statement of last 6 months (min closing balance PKR 300,000–400,000 for single person)",
    "Work proof — Business: NTN, letterhead, visiting card, chamber/tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "Confirmed hotel itinerary",
    "Confirmed ticket itinerary",
  ],
  intro: ["South Africa, at the southern tip of the continent, offers diverse ecosystems — Kruger safaris, the Cape winelands, the Garden Route and Cape Town beneath Table Mountain."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- South Korea ---- */
const southKoreaContent: Partial<VisaDetails> = {
  pageTitle: "South Korea Tourist Visa",
  pageSubtitle: "South Korea Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "15 Working Days",
  validity: "3 Months (Stay 1 Month)",
  documents: [
    "Original passport (valid 6+ months, signed on 2nd page) and all previous passports",
    "2 recent passport-size photographs (white background, matte finish)",
    "Bank statement of last 6 months with Account Maintenance Certificate (Personal + Company, min closing balance PKR 200,000–300,000 for single person)",
    "FRC (Family Registration Certificate)",
    "Copy of CNIC",
    "Request letter for embassy on company letterhead with visiting card",
    "Confirmed hotel itinerary",
    "Confirmed ticket itinerary",
    "Employment letter and salary slips of last 6 months (if employed)",
    "NTN, Chamber's Certificate, Import/Export License & Company Registration copies",
  ],
  intro: ["South Korea blends green, hilly countryside and centuries-old temples with high-tech cities like Seoul — a fascinating mix of tradition and modernity."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Sri Lanka ---- */
const sriLankaContent: Partial<VisaDetails> = {
  pageTitle: "Sri Lanka Visit Visa",
  pageSubtitle: "Sri Lanka Visit Visa from Pakistan — Complete Guide, Requirements & Fees",
  type: "ETA Visit Visa",
  processingTime: "8 Working Days",
  validity: "Travel 180 Days, Stay 30 Days",
  documents: [
    "Passport scan copy",
    "CNIC scan copy",
    "1 photo scan copy with white background",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "Sri Lanka Visit Visa",
      features: ["Sri Lanka Immigration Fees", "Visa Service Charges", "All Taxes", "30 Days Duration of Stay", "180 Days Validity (Travel Time)", "Processing 8 working days"],
      price: "USD 39",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "Sri Lanka, the gem of the Indian Ocean, is one of the most popular travel destinations in South Asia — known for its beaches, tea, wildlife and ancient heritage. Buraq e Taiba offers Sri Lanka visit visa consultancy at affordable rates.",
  ],
  sections: [
    {
      heading: "Sri Lanka Visa Policy",
      bullets: ["Sri Lanka ETA Tourist Visa", "Sri Lanka ETA Business Visa", "Sri Lanka ETA Transit Visa"],
    },
    {
      heading: "Terms & Conditions",
      bullets: [
        "The visa fee, once deposited, is not refundable if the application is rejected.",
        "All visitors must have a valid return ticket and a passport valid for at least six months.",
        "Visa regulations and costs are subject to change.",
        "Visa approval is subject to immigration; the visa fee is non-refundable in any case.",
        "Overstaying your visa will result in fines and detention.",
      ],
    },
    {
      heading: "Things to Do in Sri Lanka",
      paragraphs: ["Popular places include Sigiriya, Yala National Park, Adam's Peak, Galle Face, Gangaramaya Temple, Bundala National Park, Ravana Falls, Kandy Lake and many more."],
    },
    {
      heading: "FAQs – Sri Lanka Visit Visa from Pakistan",
      bullets: [
        "Is Sri Lanka safe for tourists? — Yes, Sri Lanka is considered safe for tourists; the best time to visit the west coast is December–March and the east coast April–September.",
        "Is halal/Pakistani food available? — Yes, many hotels and restaurants serve Pakistani/halal food at reasonable prices.",
        "Is Sri Lanka expensive? — No, accommodation, transport and food are generally affordable.",
        "What are the best safari places? — Yala, Udawalawe, Wilpattu, Minneriya and Bundala National Parks are among the best.",
      ],
    },
  ],
};

/* ---- Tajikistan ---- */
const tajikistanContent: Partial<VisaDetails> = {
  pageTitle: "Tajikistan Visit Visa",
  pageSubtitle: "Tajikistan Visit Visa from Pakistan — Complete Guide, Requirements & Fees",
  type: "eVisa / Tourist Visa",
  processingTime: "5 – 6 Working Days",
  validity: "30 Days",
  documents: [
    "Passport scan copy",
    "3 passport-size photos with white background (scan copy)",
    "CNIC photocopy",
    "Passport sign page",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "Tajikistan Tourist Visa",
      features: ["Immigration Fees", "Visa Service Charges", "All Taxes", "Processing 6 working days"],
      price: "USD 128",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "Tajikistan, surrounded by Kyrgyzstan, China, Uzbekistan and Afghanistan, is famed for hiking and climbing. The Pamir Highway — the second-highest road in the world — and crafts like ceramics and suzani make it a unique destination.",
  ],
  sections: [
    {
      heading: "Tajikistan Visa Policy",
      bullets: ["Tajikistan Tourist Visa", "Tajikistan Business Visa", "Tajikistan Diplomatic Visa", "Tajikistan Student Visa"],
    },
    {
      heading: "Best Time to Visit & Travel Tips",
      bullets: [
        "June to mid-September is the best time to visit",
        "Use local transport",
        "Carry a valid passport, return ticket and travel itinerary",
        "Must visit the Pamir Highway",
        "Use bottled water",
      ],
    },
    {
      heading: "FAQs – Tajikistan Visit Visa from Pakistan",
      bullets: [
        "Are Pakistani citizens eligible for a Tajikistan visit visa? — Yes; our professional visa consultants provide complete, step-by-step guidance throughout the process.",
        "Is an e-visa used in Tajikistan? — Yes, you must obtain the e-visa before arrival at Tajikistan's international airports.",
        "Do people speak English in Tajikistan? — Yes, along with Tajik, Russian and Persian.",
        "Can you rent a car in Tajikistan? — Yes, but it is preferred to hire a car with a driver due to local traffic rules.",
      ],
    },
  ],
};

/* ---- Thailand ---- */
const thailandContent: Partial<VisaDetails> = {
  pageTitle: "Thailand Visit Visa",
  pageSubtitle: "Thailand Visit Visa from Pakistan 2026 — Complete Guide, Requirements, Fees & Documents",
  type: "Tourist Visa",
  processingTime: "6 – 7 Working Days",
  validity: "Travel 90 Days, Stay 30 Days",
  documents: [
    "Original passport with at least 6 months validity",
    "Completed visa application form",
    "Recent passport-size photographs",
    "Bank statement (last 6 months)",
    "Travel itinerary",
    "Hotel booking confirmation",
    "Flight reservation",
    "Employment letter or business proof",
  ],
  pricing: [
    {
      duration: "30 Days",
      title: "Thailand Visit Visa",
      features: ["Thailand Immigration Fees", "Visa Service Charges", "All Taxes", "30 Days Duration of Stay", "90 Days Validity (Travel Time)", "Processing 6–7 working days"],
      price: "USD 49",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "A Thailand visit visa allows Pakistani nationals to enter Thailand for short-term purposes such as tourism, family visits or business meetings. Whether you want to explore tropical islands, enjoy vibrant nightlife or visit family, this guide explains the process step by step.",
  ],
  sections: [
    {
      heading: "Why Travel to Thailand in 2026?",
      bullets: [
        "Beautiful beaches like Phuket and Krabi",
        "Cultural landmarks and temples",
        "Budget-friendly travel options",
        "Easy visa process compared to many countries",
        "Family-friendly tourism environment",
      ],
    },
    {
      heading: "Types of Thailand Tourist Visas",
      bullets: [
        "Single-Entry Tourist Visa — Valid for one entry, stay up to 60 days",
        "Multiple-Entry Tourist Visa — For frequent travelers within the validity period",
        "Business Visit Visa — For short professional visits or meetings",
      ],
    },
    {
      heading: "Requirements from Pakistan",
      bullets: [
        "Valid Pakistani passport",
        "Proof of financial stability",
        "Confirmed travel itinerary",
        "Return flight reservation",
        "Accommodation details",
      ],
    },
    {
      heading: "Processing Time",
      bullets: ["Standard processing: 5–10 working days", "Delays may occur during peak travel seasons", "Apply at least 3–4 weeks before travel"],
    },
    {
      heading: "Common Reasons for Rejection",
      bullets: ["Incomplete documentation", "Insufficient financial proof", "Fake travel bookings", "Weak travel history", "Incorrect application details"],
    },
    {
      heading: "Best Cities to Visit in Thailand",
      bullets: ["Bangkok — Capital with vibrant nightlife", "Phuket — Famous beach destination", "Krabi — Scenic natural beauty", "Pattaya — Entertainment hub", "Chiang Mai — Cultural and historical city"],
    },
    {
      heading: "FAQs – Thailand Visit Visa from Pakistan",
      bullets: [
        "How much bank balance is required? — Maintain a reasonable balance covering travel, accommodation and daily expenses.",
        "Is there a visa on arrival for Pakistanis? — Options are limited; most applicants must apply before traveling.",
        "How many days before travel should I apply? — At least 3–4 weeks before departure.",
        "Do I need a confirmed hotel booking? — Yes, accommodation proof strengthens your application.",
        "Can I extend my Thailand tourist visa after arrival? — You can request an extension through Thai immigration authorities.",
        "Do children need a separate application? — Yes, each traveler submits an individual application.",
      ],
    },
  ],
};

/* ---- Uganda ---- */
const ugandaContent: Partial<VisaDetails> = {
  pageTitle: "Uganda Tourist Visa",
  pageSubtitle: "Uganda Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "14 Working Days",
  validity: "1 Month",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background, 2x2 inch)",
    "Valid CNIC copy",
    "FRC or MRC (if married)",
    "Polio vaccination card",
  ],
  intro: ["Uganda, in East Africa across the equator, is known for its lush plateaus, Lake Victoria and abundant wildlife including mountain gorillas."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Ukraine ---- */
const ukraineContent: Partial<VisaDetails> = {
  pageTitle: "Ukraine Tourist Visa",
  pageSubtitle: "Ukraine Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "30 Days",
  validity: "Depends on booking",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "4 passport-size photographs (white background, matte finish)",
    "Valid CNIC copy",
    "Account Maintenance Certificate with bank statement of last 6 months (min closing balance PKR 400,000–500,000)",
    "Work proof — Business: NTN, letterhead, visiting card, chamber/tax returns; Job: joining letter, 3 months' salary slips, leave letter",
    "Letter from the applicant addressed to the Visa Officer of the Consulate General",
    "FRC or MRC (if married)",
    "Polio vaccination card",
    "Travel insurance policy or letter",
    "Confirmed hotel itinerary",
    "Confirmed ticket itinerary",
  ],
  intro: ["Ukraine, in Eastern Europe, is known for its Orthodox churches, Black Sea coastline and the historic capital Kiev with its gold-domed cathedrals."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- USA ---- */
const usaContent: Partial<VisaDetails> = {
  pageTitle: "USA B1/B2 Tourist Visa",
  pageSubtitle: "USA Visa from Pakistan 2026 — B1/B2 Tourist Visa Requirements & Expert Guide",
  type: "B1/B2 Tourist Visa",
  processingTime: "3 – 14 Working Days (after interview)",
  validity: "As per Embassy",
  documents: [
    "Valid Pakistani passport (minimum 6 months beyond intended stay)",
    "Old passports showing international travel history",
    "DS-160 online nonimmigrant visa application form (completed and submitted)",
    "Interview appointment confirmation letter",
    "Visa fee payment receipt (MRV fee — approximately USD 185 / PKR 51,000)",
    "Recent passport photograph (US visa specification)",
    "Bank statements (last 6–12 months) showing strong financial standing",
    "Property documents, business registration or employment letter (proof of ties to Pakistan)",
    "Income tax returns (last 2–3 years)",
    "Invitation letter from US host (if applicable)",
    "Hotel bookings or travel itinerary",
    "Purpose of travel statement / cover letter",
    "CNIC and NTN",
  ],
  intro: [
    "The USA remains one of the most desired destinations for Pakistani travelers — for tourism, visiting family, or business and academic events. The USA visa from Pakistan is among the most demanding processes, involving a formal interview, comprehensive documentation and strong evidence of ties to Pakistan.",
    "Buraq e Taiba's visa consultancy team helps Pakistani applicants build the strongest possible USA visa application — from document preparation to interview coaching.",
  ],
  sections: [
    {
      heading: "Types of USA Visa",
      bullets: [
        "B-2 Tourist Visa — Tourism, vacation, visiting family/friends",
        "B-1 Business Visa — Business meetings, conferences, negotiations",
        "B-1/B-2 Combined Visa — Most commonly issued; covers tourism and business",
        "F-1 Student Visa — Academic study at a US institution",
        "J-1 Exchange Visitor Visa — For exchange programs",
      ],
    },
    {
      heading: "USA Visa Interview — What to Expect",
      paragraphs: ["The interview is held at the US Embassy in Islamabad or the US Consulate in Karachi and typically lasts 3–5 minutes. The officer assesses whether you are likely to return to Pakistan and whether your purpose of travel is credible. We provide interview preparation covering likely questions, how to answer confidently and how to present your ties to Pakistan."],
    },
    {
      heading: "Why USA Visa Applications Get Rejected",
      bullets: [
        "Failure to demonstrate strong ties to Pakistan",
        "Weak or inconsistent financial profile",
        "Lack of international travel history",
        "Vague or inconsistent answers during the interview",
        "Previous refusal without sufficiently changed circumstances",
        "Overly large bank balance deposited just before application",
      ],
    },
    {
      heading: "FAQs – USA Visa from Pakistan",
      bullets: [
        "How difficult is it to get a USA visa from Pakistan? — It is among the most challenging due to strict documentation and interview requirements; our consultancy significantly improves your application quality.",
        "How much is the USA visa fee? — The MRV application fee is approximately USD 185 (around PKR 51,000), non-refundable regardless of outcome.",
        "How long does processing take? — After the interview, typically 3–14 working days. Appointment wait times can be weeks to months, so apply 3–6 months in advance.",
      ],
    },
  ],
};

/* ---- Uzbekistan ---- */
const uzbekistanContent: Partial<VisaDetails> = {
  pageTitle: "Uzbekistan Visit Visa",
  pageSubtitle: "Uzbekistan Visit Visa from Pakistan — Complete Guide, Requirements & Fees",
  type: "eVisa / Visit Visa",
  processingTime: "10 – 12 Working Days",
  validity: "60 Days (Travel Time)",
  documents: [
    "Passport valid for at least 6 months",
    "ID card (CNIC) copy",
    "White background passport-size photo",
    "6 months bank statement with bank maintenance letter (balance should be PKR 500,000)",
    "Job or business letter",
  ],
  pricing: [
    {
      duration: "Visit Visa",
      title: "Uzbekistan Visit Visa",
      features: ["Uzbekistan Immigration Fees", "Visa Service Charges", "All Taxes", "60 Days Validity (Travel Time)", "Processing 10–12 working days", "Includes Telex Charge"],
      price: "USD 137",
      priceNote: "/Per Person",
    },
    {
      duration: "15 Days",
      title: "Uzbekistan Visit Visa",
      features: ["Visit Visa — 15 Days Duration", "Immigration & Service Charges", "All Taxes"],
      price: "PKR 20,000",
      priceNote: "/Per Person",
    },
  ],
  intro: [
    "The Republic of Uzbekistan, a doubly landlocked country in Central Asia, has a diverse cultural heritage thanks to its position on the Great Silk Road. Buraq e Taiba offers affordable Uzbekistan visit visas to Pakistani citizens, with 5-star hotel accommodation and return tickets at low rates.",
  ],
  sections: [
    {
      heading: "Cities to Explore",
      paragraphs: ["Uzbekistan's most important cities include Tashkent, Ferghana, Bukhara, Khiva, Namangan, Nukus, Samarkand, Shakhrisabz and Termez — historic Silk Road centers famed for their mosques and architecture."],
    },
  ],
};

/* ---- Vietnam ---- */
const vietnamContent: Partial<VisaDetails> = {
  pageTitle: "Vietnam Tourist Visa",
  pageSubtitle: "Vietnam Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "7 Working Days",
  validity: "Travel 3 Months, Stay 1 Month",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any)",
    "Three photographs (35x50) with white background (matte finish)",
    "Valid CNIC copy",
    "Account Maintenance Certificate with bank statement of last 6 months (min balance PKR 300,000 for single person)",
    "Confirmed hotel itinerary",
    "Confirmed ticket itinerary",
    "Request letter for embassy on company letterhead with visiting card",
  ],
  intro: ["Vietnam, a Southeast Asian country on the South China Sea, is known for its beaches, rivers, Buddhist pagodas and bustling cities like Hanoi and Ho Chi Minh City."],
  sections: [{ heading: "Important Note", bullets: ["All visa charges are non-refundable in case of visa rejection or delay."] }],
};

/* ---- Zambia ---- */
const zambiaContent: Partial<VisaDetails> = {
  pageTitle: "Zambia Tourist Visa",
  pageSubtitle: "Zambia Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "Subject to Embassy",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background, 35x45 mm)",
    "Work proof",
    "Valid CNIC copy",
    "FRC or MRC (if family)",
    "Applicant mobile number",
  ],
  intro: ["Zambia is a landlocked country in Southern Africa, famous for Victoria Falls, the Zambezi River and abundant wildlife."],
  sections: [],
};

/* ---- Zimbabwe ---- */
const zimbabweContent: Partial<VisaDetails> = {
  pageTitle: "Zimbabwe Tourist Visa",
  pageSubtitle: "Zimbabwe Visa from Pakistan — Requirements & Document Guide",
  type: "Tourist Visa",
  processingTime: "15 – 20 Working Days",
  validity: "As per Embassy",
  documents: [
    "Original passport with 8 months validity (attach previous passport if any); 2nd page must be signed",
    "2 recent passport-size photographs (white background, 35x45 mm)",
    "Work proof",
    "Valid CNIC copy",
    "FRC or MRC (if family)",
    "Applicant mobile number",
  ],
  intro: ["Zimbabwe, in southern Africa, is known for the dramatic Victoria Falls, Hwange National Park and the ancient ruins of Great Zimbabwe."],
  sections: [],
};

/* ---- Iran ---- */
const iranContent: Partial<VisaDetails> = {
  pageTitle: "Iran Tourist E-Visa",
  pageSubtitle: "Iran E-Visa from Pakistan — Requirements & Fees",
  type: "Tourist E-Visa",
  processingTime: "7 Working Days",
  validity: "Single / Double / Multiple Entry",
  documents: [
    "Original passport with minimum 6 months validity (and previous passports if any)",
    "FIR report (English, notarized) if previous passport lost",
    "4 photos with white background (taken within 6 months)",
    "Copy of CNIC",
    "Bank statement of last 6 months (closing minimum 4 lac) with account maintenance certificate",
    "NTN Certificate",
    "Covering letter of your business / job letter",
    "FRC and MRC if travelling with family",
    "Travel insurance",
  ],
  intro: ["Iran offers Pakistani travelers a rich blend of Islamic heritage, historic cities and stunning landscapes. Buraq e Taiba arranges your Iran tourist e-visa with complete documentation support."],
  sections: [{ heading: "Important Note", bullets: ["Processing time is 7 working days. All charges are non-refundable in case of rejection or delay."] }],
};

/* ---- Lebanon ---- */
const lebanonContent: Partial<VisaDetails> = {
  pageTitle: "Lebanon Sticker Visa",
  pageSubtitle: "Lebanon Visa from Pakistan — Requirements & Fees",
  type: "Tourist Visa",
  processingTime: "3 – 8 Working Days",
  validity: "Single / Double Entry",
  documents: [
    "Scan passport with minimum 6 months validity",
    "White background passport-size picture (taken within 6 months)",
    "Scan CNIC",
    "Bank statement of last 6 months (closing minimum 3 lac) with account maintenance certificate",
    "Covering letter of your business",
    "Confirmed issued ticket",
    "Hotel booking",
  ],
  intro: ["Lebanon, with its Mediterranean coastline, ancient ruins and vibrant capital Beirut, is a fascinating destination. Buraq e Taiba handles your Lebanon visa application end to end."],
  sections: [{ heading: "Important Note", bullets: ["All documents must be less than 2MB. Fee is non-refundable in case of rejection."] }],
};

/* ---- Ethiopia ---- */
const ethiopiaContent: Partial<VisaDetails> = {
  pageTitle: "Ethiopia E-Visa",
  pageSubtitle: "Ethiopia E-Visa from Pakistan — Requirements & Fees",
  type: "Tourist / Business Visa",
  processingTime: "7 – 8 Weeks",
  validity: "Single / Multiple Entry",
  documents: [
    "Original passport with minimum 6 months validity",
    "4 photos with white background (2x2, taken within 6 months)",
    "Copy of CNIC",
    "Bank statement of last 6 months (closing minimum 3–4 lac) with account maintenance certificate",
    "NTN Certificate",
    "2 covering letters of your business (stamped)",
    "Membership certificate",
    "Tax return",
    "Itinerary & hotel booking",
    "Polio certificate (IPV) from government hospital/clinic",
    "Dengue report (IGG + IGM and NS1)",
    "Invitation (intimation to embassy)",
  ],
  intro: ["Ethiopia, the cradle of ancient civilizations, offers rich history and dramatic landscapes. Buraq e Taiba assists with your Ethiopia e-visa documentation."],
  sections: [{ heading: "Important Note", bullets: ["Processing is 7–8 weeks; if the embassy requires more time, the company is not responsible."] }],
};

/* ---- Cambodia ---- */
const cambodiaContent: Partial<VisaDetails> = {
  pageTitle: "Cambodia E-Visa",
  pageSubtitle: "Cambodia E-Visa from Pakistan — Requirements & Fees",
  type: "Tourist E-Visa",
  processingTime: "10 Working Days",
  validity: "3 Month Validity, 1 Month Stay",
  documents: [
    "Passport first page with minimum 6 months validity (scan)",
    "Clear & straight picture with casual colourful dress (taken within 6 months, scan)",
    "Residence proof ID card (scan)",
  ],
  intro: ["Cambodia, home to the magnificent Angkor Wat, is a rising Southeast Asian destination. Buraq e Taiba arranges your Cambodia e-visa quickly and reliably."],
  sections: [{ heading: "Important Note", bullets: ["Processing time 10 working days (depends on embassy). Documents must be less than 2MB; fee non-refundable in case of rejection."] }],
};

/* ---- Djibouti ---- */
const djiboutiContent: Partial<VisaDetails> = {
  pageTitle: "Djibouti E-Visa",
  pageSubtitle: "Djibouti E-Visa from Pakistan — Requirements & Fees",
  type: "Tourist E-Visa",
  processingTime: "7 Working Days",
  validity: "As per Embassy",
  documents: [
    "Passport first page with 6 months validity (scan)",
    "Photo with white background (scan)",
    "Residence proof ID card (scan)",
    "Contact detail of applicant",
    "Vaccination certificate",
  ],
  intro: ["Djibouti, a small nation on the Horn of Africa, offers unique landscapes and Red Sea coastline. Buraq e Taiba handles your Djibouti e-visa application."],
  sections: [{ heading: "Important Note", bullets: ["Documents must be less than 2MB; fee non-refundable in case of rejection."] }],
};

/* ---- Morocco ---- */
const moroccoContent: Partial<VisaDetails> = {
  pageTitle: "Morocco Sticker Visa",
  pageSubtitle: "Morocco Visa from Pakistan — Requirements",
  type: "Tourist / Business Visa",
  processingTime: "Subject to Embassy",
  validity: "As per Embassy",
  documents: [
    "Original passport, ID card copy",
    "2 pictures with blue background (2x3 cm)",
    "NTN",
    "Covering letter of your business",
    "Bank statement of last 6 months (closing minimum 5–8 lac) with account maintenance certificate",
    "Tax returns",
    "Membership certificate",
    "FRC, MRC and birth certificate",
    "Invitation (attested) for business visa, with inviter's passport & ID copies",
  ],
  intro: ["Morocco enchants travelers with its imperial cities, deserts and coastline. Buraq e Taiba assists with your Morocco visa documentation."],
  sections: [{ heading: "Important Note", bullets: ["Self-appearance may be required for first-time submission; embassy fee is paid by the customer."] }],
};

/* ---- East Africa ---- */
const eastAfricaContent: Partial<VisaDetails> = {
  pageTitle: "East Africa E-Visa",
  pageSubtitle: "East Africa E-Visa (Kenya, Uganda, Rwanda) from Pakistan",
  type: "Tourist E-Visa",
  processingTime: "10 Working Days",
  validity: "3 Month Validity, 1 Month Stay",
  documents: [
    "Passport first page with minimum 6 months validity (scan)",
    "Passport second page (scan)",
    "Clear & straight picture with casual colourful dress (taken within 6 months, scan)",
    "Residence proof ID card (scan)",
  ],
  intro: ["The East Africa single e-visa covers Kenya, Uganda and Rwanda on one permit — perfect for a multi-country safari adventure. Buraq e Taiba arranges it for you."],
  sections: [{ heading: "Important Note", bullets: ["Processing time 10 working days (depends on embassy). Documents must be less than 2MB; fee non-refundable in case of rejection."] }],
};

const richContent: Record<string, Partial<VisaDetails>> = {
  "saudi-arabia": saudiContent,
  "dubai": dubaiContent,
  "iran": iranContent,
  "lebanon": lebanonContent,
  "ethiopia": ethiopiaContent,
  "cambodia": cambodiaContent,
  "djibouti": djiboutiContent,
  "morocco": moroccoContent,
  "east-africa": eastAfricaContent,
  "uk": ukContent,
  "schengen": schengenContent,
  "turkey": turkeyContent,
  "malaysia": malaysiaContent,
  "australia": australiaContent,
  "azerbaijan": azerbaijanContent,
  "bahrain": bahrainContent,
  "canada": canadaContent,
  "egypt": egyptContent,
  "china": chinaContent,
  "hong-kong": hongKongContent,
  "indonesia": indonesiaContent,
  "ireland": irelandContent,
  "japan": japanContent,
  "jordan": jordanContent,
  "kazakhstan": kazakhstanContent,
  "kenya": kenyaContent,
  "kyrgyzstan": kyrgyzstanContent,
  "mauritius": mauritiusContent,
  "myanmar": myanmarContent,
  "nepal": nepalContent,
  "new-zealand": newZealandContent,
  "oman": omanContent,
  "philippines": philippinesContent,
  "qatar": qatarContent,
  "russia": russiaContent,
  "rwanda": rwandaContent,
  "singapore": singaporeContent,
  "south-africa": southAfricaContent,
  "south-korea": southKoreaContent,
  "sri-lanka": sriLankaContent,
  "tajikistan": tajikistanContent,
  "thailand": thailandContent,
  "uganda": ugandaContent,
  "ukraine": ukraineContent,
  "usa": usaContent,
  "uzbekistan": uzbekistanContent,
  "vietnam": vietnamContent,
  "zambia": zambiaContent,
  "zimbabwe": zimbabweContent,
};

/* ------------------------------------------------------------------ */
/*  Pricing overrides (PDF rates + PKR 5,000 markup)                   */
/* ------------------------------------------------------------------ */
const N = "/Per Person";
const pdfPricing: Record<string, VisaPlan[]> = {
  indonesia: [
    { duration: "3M / 60 Days Stay", title: "Indonesia Sticker Visit Visa", features: ["Single Entry", "Validity 3 months", "Stay 60 days"], price: "PKR 28,000", priceNote: N },
    { duration: "3M / 60 Days Stay", title: "Indonesia Business (Sticker) Visa", features: ["Single Entry", "Validity 3 months", "Stay 60 days"], price: "PKR 52,000", priceNote: N },
    { duration: "Single Entry", title: "Indonesia E-Visa", features: ["Single Entry"], price: "PKR 28,000", priceNote: N },
  ],
  malaysia: [
    { duration: "6 Month Validity", title: "Malaysia E-Visa", features: ["Single Entry", "6 Month Validity", "1 Month Stay", "Processing 10–15 days"], price: "PKR 16,000", priceNote: N },
    { duration: "Multiple Entry", title: "Malaysia E-Visa (Multiple)", features: ["Multiple Entry", "6 Month Validity", "1 Month Stay"], price: "On Call" },
  ],
  vietnam: [
    { duration: "E-Visa Single Entry", title: "Vietnam E-Visa", features: ["Single Entry", "Stay & validity per embassy"], price: "PKR 15,000", priceNote: N },
    { duration: "1 Month Multiple", title: "Vietnam Sticker Visa", features: ["Talex from immigration required"], price: "USD 160", priceNote: N },
    { duration: "1 Year Multiple", title: "Vietnam Sticker Visa", features: ["Multiple Entry", "Talex required"], price: "USD 330", priceNote: N },
  ],
  myanmar: [
    { duration: "Tourist (Single)", title: "Myanmar Sticker Visa", features: ["28 Days Stay", "Single Entry"], price: "PKR 20,000", priceNote: N },
    { duration: "Business (Single)", title: "Myanmar Sticker Visa", features: ["70 Days Stay", "Invitation required"], price: "PKR 25,000", priceNote: N },
    { duration: "E-Visa Tourist", title: "Myanmar E-Visa", features: ["28 Days Stay", "Single Entry"], price: "PKR 19,000", priceNote: N },
  ],
  thailand: [
    { duration: "Single Entry", title: "Thailand E-Visit Visa", features: ["Single Entry"], price: "PKR 33,000", priceNote: N },
    { duration: "Multiple Entry", title: "Thailand E-Visit Visa", features: ["Multiple Entry"], price: "PKR 72,000", priceNote: N },
  ],
  philippines: [
    { duration: "Filing", title: "Philippines Sticker Visa", features: ["Filing, passport receiving & delivery", "Self appearance required for submission"], price: "PKR 15,000", priceNote: N },
  ],
  mauritius: [
    { duration: "Tourist Visa", title: "Mauritius Sticker Visa", features: ["Processing 3–4 weeks"], price: "PKR 20,000", priceNote: N },
  ],
  uzbekistan: [
    { duration: "Tourist Single Entry", title: "Uzbekistan Tourist Visa", features: ["Validity 3 months", "Stay 21 days", "Insurance included", "Telex arranged"], price: "PKR 32,500", priceNote: N },
    { duration: "Tourist Urgent", title: "Uzbekistan Tourist Visa", features: ["Faster telex (7 days)"], price: "PKR 50,000", priceNote: N },
    { duration: "Transit", title: "Uzbekistan Transit Visa", features: ["Single Entry"], price: "PKR 27,000", priceNote: N },
  ],
  iran: [
    { duration: "Single Entry", title: "Iran Tourist E-Visa", features: ["Single Entry", "Processing 7 working days"], price: "USD 140", priceNote: N },
    { duration: "Double Entry", title: "Iran Tourist E-Visa", features: ["Double Entry"], price: "USD 180", priceNote: N },
    { duration: "3 Months Multiple", title: "Iran Tourist E-Visa", features: ["Multiple Entries"], price: "USD 230", priceNote: N },
    { duration: "6 Months Multiple", title: "Iran Tourist E-Visa", features: ["Multiple Entries"], price: "USD 270", priceNote: N },
  ],
  lebanon: [
    { duration: "Single (7–8 days)", title: "Lebanon Tourist Visa", features: ["Single Entry"], price: "PKR 19,000", priceNote: N },
    { duration: "Double (7–8 days)", title: "Lebanon Tourist Visa", features: ["Double Entry"], price: "PKR 27,000", priceNote: N },
    { duration: "Single (3 days)", title: "Lebanon Tourist Visa — Express", features: ["Single Entry"], price: "PKR 40,000", priceNote: N },
    { duration: "Double (3 days)", title: "Lebanon Tourist Visa — Express", features: ["Double Entry"], price: "PKR 55,000", priceNote: N },
  ],
  zimbabwe: [
    { duration: "Single Entry", title: "Zimbabwe E-Visit Visa", features: ["Processing 5 working days"], price: "PKR 17,500", priceNote: N },
    { duration: "Multiple Entry", title: "Zimbabwe E-Visit Visa", features: ["Multiple Entry"], price: "PKR 93,500", priceNote: N },
  ],
  kenya: [
    { duration: "Single Entry 15 Days", title: "Kenya E-Visit Visa", features: ["15 Days", "1st time traveler"], price: "PKR 15,000", priceNote: N },
    { duration: "Single Entry 30 Days", title: "Kenya E-Visit Visa", features: ["30 Days", "1st time traveler"], price: "PKR 20,000", priceNote: N },
    { duration: "Multiple Entry 90 Days", title: "Kenya E-Visit Visa", features: ["Invitation required"], price: "PKR 55,000", priceNote: N },
  ],
  nepal: [
    { duration: "Single 15 Days", title: "Nepal E-Visa", features: ["Validity 6 Months"], price: "PKR 13,000", priceNote: N },
    { duration: "Single 30 Days", title: "Nepal E-Visa", features: ["Validity 6 Months"], price: "PKR 15,000", priceNote: N },
    { duration: "3 Months Multiple 90 Days", title: "Nepal E-Visa", features: ["Multiple Entry"], price: "PKR 27,000", priceNote: N },
  ],
  "sri-lanka": [
    { duration: "E-Visa", title: "Sri Lanka E-Visa", features: ["Processing 7 working days"], price: "PKR 32,000", priceNote: N },
  ],
  ethiopia: [
    { duration: "Single Tourist", title: "Ethiopia E-Visa", features: ["Single Entry", "7–8 week processing"], price: "PKR 27,000", priceNote: N },
    { duration: "Single Business", title: "Ethiopia E-Visa", features: ["Single Entry Business"], price: "PKR 40,400", priceNote: N },
    { duration: "Multiple Business", title: "Ethiopia E-Visa", features: ["Multiple Entry Business"], price: "PKR 52,400", priceNote: N },
  ],
  azerbaijan: [
    { duration: "Normal", title: "Azerbaijan E-Visa", features: ["Tourist / Business / Student & more", "Normal processing"], price: "PKR 16,000", priceNote: N },
    { duration: "Urgent (3–4 Hours)", title: "Azerbaijan E-Visa", features: ["Urgent processing"], price: "PKR 27,500", priceNote: N },
  ],
  singapore: [
    { duration: "Online Visa", title: "Singapore E-Visa (Karachi Consulate)", features: ["Online application"], price: "PKR 13,500", priceNote: N },
    { duration: "Normal Processing", title: "Singapore Tourist Visa", features: ["Tourist Visa"], price: "PKR 19,000", priceNote: N },
    { duration: "Express Processing", title: "Singapore Tourist Visa", features: ["Express"], price: "PKR 40,000", priceNote: N },
    { duration: "Business Visa", title: "Singapore Business Visa", features: ["Business"], price: "PKR 48,000", priceNote: N },
  ],
  cambodia: [
    { duration: "E-Visa", title: "Cambodia E-Visa", features: ["3 Month Validity", "1 Month Stay", "Processing 10 working days"], price: "PKR 22,500", priceNote: N },
  ],
  "east-africa": [
    { duration: "E-Visa", title: "East Africa E-Visa (Kenya, Uganda, Rwanda)", features: ["3 Month Validity", "1 Month Stay", "Processing 10 working days"], price: "PKR 38,500", priceNote: N },
  ],
  djibouti: [
    { duration: "E-Visa", title: "Djibouti E-Visa", features: ["Processing 7 working days"], price: "PKR 23,000", priceNote: N },
  ],
  "south-africa": [
    { duration: "Single Entry", title: "South Africa Sticker Visa", features: ["One month stay", "Embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
  qatar: [
    { duration: "Freelance (1 Month Stay)", title: "Qatar Freelance Sticker Visa", features: ["Single Entry", "Embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
    { duration: "2 Years", title: "Qatar Freelance Work Visa", features: ["2 Year work visa"], price: "PKR 605,000", priceNote: N },
  ],
  russia: [
    { duration: "File Processing", title: "Russia Sticker Visa", features: ["File & processing charges", "Self appearance required", "Service fee paid by customer"], price: "PKR 15,000", priceNote: N },
  ],
  turkey: [
    { duration: "Sticker Visa", title: "Turkey Sticker Visa", features: ["Requires valid Schengen visa", "Processing 1–2 days"], price: "PKR 27,000", priceNote: N },
    { duration: "E-Visa Transit", title: "Turkey E-Visa", features: ["Transit"], price: "PKR 30,000", priceNote: N },
    { duration: "E-Visa Visit", title: "Turkey E-Visa", features: ["Visit"], price: "PKR 55,000", priceNote: N },
  ],
  "hong-kong": [
    { duration: "Transit Visa", title: "Hong Kong E-Visa", features: ["Transit"], price: "PKR 30,000", priceNote: N },
    { duration: "Visit Visa", title: "Hong Kong E-Visa", features: ["Visit"], price: "PKR 55,000", priceNote: N },
  ],
  japan: [
    { duration: "File Processing", title: "Japan E-Visa File Processing", features: ["Appointment & embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
  schengen: [
    { duration: "File Processing", title: "Schengen File Processing", features: ["Appointment & embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
  usa: [
    { duration: "File Processing", title: "USA File Processing", features: ["Appointment & embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
  canada: [
    { duration: "File Processing", title: "Canada File Processing", features: ["Appointment & embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
  australia: [
    { duration: "File Processing", title: "Australia File Processing", features: ["Appointment & embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
  uk: [
    { duration: "File Processing", title: "UK File Processing", features: ["Appointment & embassy fee paid by customer"], price: "PKR 55,000", priceNote: N },
  ],
};

export const visaData: VisaDetails[] = [
  { name: "Australia", flag: "🇦🇺", slug: "australia" },
  { name: "Azerbaijan", flag: "🇦🇿", slug: "azerbaijan" },
  { name: "Bahrain", flag: "🇧🇭", slug: "bahrain" },
  { name: "Cambodia", flag: "🇰🇭", slug: "cambodia" },
  { name: "Canada", flag: "🇨🇦", slug: "canada" },
  { name: "China", flag: "🇨🇳", slug: "china" },
  { name: "Djibouti", flag: "🇩🇯", slug: "djibouti" },
  { name: "East Africa", flag: "🇰🇪", slug: "east-africa" },
  { name: "Ethiopia", flag: "🇪🇹", slug: "ethiopia" },
  { name: "Dubai", flag: "🇦🇪", slug: "dubai" },
  { name: "Egypt", flag: "🇪🇬", slug: "egypt" },
  { name: "Germany", flag: "🇩🇪", slug: "germany" },
  { name: "Hong Kong", flag: "🇭🇰", slug: "hong-kong" },
  { name: "Hungary", flag: "🇭🇺", slug: "hungary" },
  { name: "Indonesia", flag: "🇮🇩", slug: "indonesia" },
  { name: "Iran", flag: "🇮🇷", slug: "iran" },
  { name: "Ireland", flag: "🇮🇪", slug: "ireland" },
  { name: "Japan", flag: "🇯🇵", slug: "japan" },
  { name: "Jordan", flag: "🇯🇴", slug: "jordan" },
  { name: "Kazakhstan", flag: "🇰🇿", slug: "kazakhstan" },
  { name: "Kenya", flag: "🇰🇪", slug: "kenya" },
  { name: "Kyrgyzstan", flag: "🇰🇬", slug: "kyrgyzstan" },
  { name: "Lebanon", flag: "🇱🇧", slug: "lebanon" },
  { name: "Malaysia", flag: "🇲🇾", slug: "malaysia" },
  { name: "Morocco", flag: "🇲🇦", slug: "morocco" },
  { name: "Mauritius", flag: "🇲🇺", slug: "mauritius" },
  { name: "Myanmar", flag: "🇲🇲", slug: "myanmar" },
  { name: "Nepal", flag: "🇳🇵", slug: "nepal" },
  { name: "New Zealand", flag: "🇳🇿", slug: "new-zealand" },
  { name: "Oman", flag: "🇴🇲", slug: "oman" },
  { name: "Russia", flag: "🇷🇺", slug: "russia" },
  { name: "Philippines", flag: "🇵🇭", slug: "philippines" },
  { name: "Qatar", flag: "🇶🇦", slug: "qatar" },
  { name: "Rwanda", flag: "🇷🇼", slug: "rwanda" },
  { name: "Saudi Arabia", flag: "🇸🇦", slug: "saudi-arabia" },
  { name: "Schengen", flag: "🇪🇺", slug: "schengen" },
  { name: "Singapore", flag: "🇸🇬", slug: "singapore" },
  { name: "South Africa", flag: "🇿🇦", slug: "south-africa" },
  { name: "South Korea", flag: "🇰🇷", slug: "south-korea" },
  { name: "Sri Lanka", flag: "🇱🇰", slug: "sri-lanka" },
  { name: "Tajikistan", flag: "🇹🇯", slug: "tajikistan" },
  { name: "Thailand", flag: "🇹🇭", slug: "thailand" },
  { name: "Turkey", flag: "🇹🇷", slug: "turkey" },
  { name: "Uganda", flag: "🇺🇬", slug: "uganda" },
  { name: "Ukraine", flag: "🇺🇦", slug: "ukraine" },
  { name: "UK", flag: "🇬🇧", slug: "uk" },
  { name: "USA", flag: "🇺🇸", slug: "usa" },
  { name: "Uzbekistan", flag: "🇺🇿", slug: "uzbekistan" },
  { name: "Vietnam", flag: "🇻🇳", slug: "vietnam" },
  { name: "Zambia", flag: "🇿🇲", slug: "zambia" },
  { name: "Zimbabwe", flag: "🇿🇼", slug: "zimbabwe" }
].map(v => {
  const extra = richContent[v.slug] ?? {};
  return {
    ...v,
    type: extra.type ?? "Tourist / Visit Visa",
    processingTime: extra.processingTime ?? "7 – 14 Working Days",
    validity: extra.validity ?? "30 Days to 3 Months",
    landmarkImage: `/images/destinations/${v.slug}.jpg`,
    documents: extra.documents ?? defaultDocs,
    pageTitle: extra.pageTitle,
    pageSubtitle: extra.pageSubtitle,
    intro: extra.intro,
    pricing: pdfPricing[v.slug] ?? extra.pricing,
    sections: extra.sections,
  };
});

export function getVisaBySlug(slug: string) {
  return visaData.find(v => v.slug === slug);
}
