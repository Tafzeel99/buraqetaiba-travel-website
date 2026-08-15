import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import VisaEligibilityChecker from "@/components/visa/VisaEligibilityChecker";
import { wa } from "@/lib/site";
import { CheckIcon, ArrowRight, WhatsAppIcon } from "@/components/Icons";
import Link from "next/link";
import Flag from "@/components/Flag";

export const metadata: Metadata = {
  title: "Visa Services & Saudi Eligibility Checker",
  description:
    "Check Saudi e-Visa & Umrah visa eligibility interactively. Worldwide visa assistance from Karachi — Saudi, UAE, UK, Schengen, Turkey and Malaysia.",
  alternates: { canonical: "/visa" },
};

const visas = [
  { name: "Saudi Arabia", slug: "saudi-arabia", note: "Umrah & Visit visas", time: "3–7 days", flag: "🇸🇦" },
  { name: "United Arab Emirates", slug: "dubai", note: "30 & 90-day visit visas", time: "2–4 days", flag: "🇦🇪" },
  { name: "United Kingdom", slug: "uk", note: "Standard visitor visa", time: "3–6 weeks", flag: "🇬🇧" },
  { name: "Schengen (Europe)", slug: "schengen", note: "Tourist & family visit", time: "2–4 weeks", flag: "🇪🇺" },
  { name: "Türkiye", slug: "turkey", note: "e-Visa & sticker visa", time: "3–10 days", flag: "🇹🇷" },
  { name: "Malaysia", slug: "malaysia", note: "eVisa & eNTRI", time: "3–5 days", flag: "🇲🇾" },
];

const otherVisas = [
  { name: "Australia", flag: "🇦🇺", slug: "australia" },
  { name: "Azerbaijan", flag: "🇦🇿", slug: "azerbaijan" },
  { name: "Bahrain", flag: "🇧🇭", slug: "bahrain" },
  { name: "Cambodia", flag: "🇰🇭", slug: "cambodia" },
  { name: "Canada", flag: "🇨🇦", slug: "canada" },
  { name: "China", flag: "🇨🇳", slug: "china" },
  { name: "Djibouti", flag: "🇩🇯", slug: "djibouti" },
  { name: "East Africa", flag: "🇰🇪", slug: "east-africa" },
  { name: "Egypt", flag: "🇪🇬", slug: "egypt" },
  { name: "Ethiopia", flag: "🇪🇹", slug: "ethiopia" },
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
  { name: "Mauritius", flag: "🇲🇺", slug: "mauritius" },
  { name: "Morocco", flag: "🇲🇦", slug: "morocco" },
  { name: "Myanmar", flag: "🇲🇲", slug: "myanmar" },
  { name: "Nepal", flag: "🇳🇵", slug: "nepal" },
  { name: "New Zealand", flag: "🇳🇿", slug: "new-zealand" },
  { name: "Oman", flag: "🇴🇲", slug: "oman" },
  { name: "Philippines", flag: "🇵🇭", slug: "philippines" },
  { name: "Qatar", flag: "🇶🇦", slug: "qatar" },
  { name: "Russia", flag: "🇷🇺", slug: "russia" },
  { name: "Rwanda", flag: "🇷🇼", slug: "rwanda" },
  { name: "Singapore", flag: "🇸🇬", slug: "singapore" },
  { name: "South Africa", flag: "🇿🇦", slug: "south-africa" },
  { name: "South Korea", flag: "🇰🇷", slug: "south-korea" },
  { name: "Sri Lanka", flag: "🇱🇰", slug: "sri-lanka" },
  { name: "Tajikistan", flag: "🇹🇯", slug: "tajikistan" },
  { name: "Thailand", flag: "🇹🇭", slug: "thailand" },
  { name: "Uganda", flag: "🇺🇬", slug: "uganda" },
  { name: "Ukraine", flag: "🇺🇦", slug: "ukraine" },
  { name: "USA", flag: "🇺🇸", slug: "usa" },
  { name: "Uzbekistan", flag: "🇺🇿", slug: "uzbekistan" },
  { name: "Vietnam", flag: "🇻🇳", slug: "vietnam" },
  { name: "Zambia", flag: "🇿🇲", slug: "zambia" },
  { name: "Zimbabwe", flag: "🇿🇼", slug: "zimbabwe" },
];

const support = [
  "Document checklist tailored to your case",
  "Application form filling & review",
  "Appointment & biometric booking",
  "Cover letter & itinerary preparation",
  "Status tracking and follow-up",
  "Honest assessment before you pay",
];

const visaFaqs = [
  { q: "Do you guarantee visa approval?", a: "No agency can guarantee approval — the final decision rests with the embassy. What we do guarantee is a complete, correctly-prepared application and honest advice on your chances before you commit." },
  { q: "What documents will I need?", a: "It varies by country and visa type, but typically: passport, photos, bank statements, employment/business proof and travel details. We send you a tailored checklist once you share your plan." },
  { q: "How long does processing take?", a: "It depends on the country and season — from a few days for GCC visit visas to several weeks for UK/Schengen. Each visa card shows a typical range; we confirm exact timelines for your case." },
  { q: "Can you help with appointments?", a: "Yes. We book embassy/VFS appointments and biometric slots and guide you on what to bring on the day." },
];

export default function VisaPage() {
  return (
    <>
      <PageHero
        crumb="Visa Services"
        title="Worldwide visas, expertly handled"
        subtitle="From Saudi and UAE to the UK, Schengen and beyond — our visa specialists prepare your application correctly the first time and keep you updated at every step."
        image="/images/banners/visa.png"
        imageAlt="Visa Services — Buraq e Taiba"
      />

      {/* Embedded Saudi Visa Eligibility Checker */}
      <section className="bg-navy-950 py-12 sm:py-16 border-b border-navy-800">
        <div className="container-x">
          <VisaEligibilityChecker />
        </div>
      </section>

      {/* visa types */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              center
              eyebrow="Destinations we cover"
              title={
                <>
                  Choose{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    your destination
                  </span>
                </>
              }
              lead="Processing times are typical estimates and vary with embassy workload and your profile."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visas.map((v, i) => (
              <Reveal key={v.name} delay={(i % 3) * 0.08}>
                <div className="group flex h-full flex-col rounded-lg2 border border-ink/10 bg-white p-7 shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md2">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="grid h-[54px] w-[54px] place-items-center rounded-[14px] border border-ink/10 bg-gradient-to-br from-surface-2 to-white shadow-sm">
                      <Flag flag={v.flag} className="text-[1.9rem] shadow-sm" />
                    </span>
                    <span className="rounded-full bg-primary-500/10 px-3 py-1.5 font-display text-[0.74rem] font-semibold text-primary-500">
                      {v.time}
                    </span>
                  </div>
                  <h3 className="text-[1.2rem]">{v.name}</h3>
                  <p className="mt-1 text-[0.92rem] text-ink-soft">{v.note}</p>
                  <Link
                    href={`/visa/${v.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 font-display text-[0.9rem] font-semibold text-primary-500 hover:text-indigo-600 transition"
                  >
                    View Requirements <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* more destinations */}
      <section className="section-pad pt-0 bg-surface">
        <div className="container-x">
          <Reveal>
            <div className="mb-8 text-center sm:mb-12">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">More Destinations</h2>
              <p className="mt-2 text-[0.95rem] text-ink-soft sm:text-[1.05rem]">We also process visas for the following countries</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {otherVisas.map((v, i) => (
              <Reveal key={v.name} delay={(i % 6) * 0.05}>
                <Link
                  href={`/visa/${v.slug}`}
                  className="flex h-full items-center gap-3 rounded-lg2 border border-ink/10 bg-white p-3.5 shadow-sm transition-all hover:border-primary-500 hover:-translate-y-1 hover:shadow-md2"
                >
                  <Flag flag={v.flag} className="text-[1.4rem] shadow-sm" />
                  <span className="font-medium text-[0.92rem] text-ink">{v.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* what we do */}
      <section className="section-pad relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-850">
        <div className="glow h-[420px] w-[420px] -right-[8%] top-0 bg-[radial-gradient(circle,#2456E6,transparent_70%)] opacity-50" />
        <div className="container-x on-dark relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeader
                gold
                eyebrow="How we help"
                title={
                  <>
                    A real expert{" "}
                    <span
                      style={{
                        background: "linear-gradient(135deg, #37A4D9, #0E69B2)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      in your corner
                    </span>
                  </>
                }
                lead="Visa rejections usually come down to small mistakes. We make sure your file is complete, consistent and convincing."
                className="text-[#AEBBDA]"
              />
              <a href={wa("I'd like a visa consultation.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg mt-7">
                <WhatsAppIcon className="h-[19px] w-[19px]" /> Free visa consultation
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-3.5">
              {support.map((s) => (
                <li key={s} className="glass-dark flex items-center gap-3.5 rounded p-4">
                  <span className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-sky-400/16 text-sky-300">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-[0.98rem] text-white">{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Faq
        items={visaFaqs}
        eyebrow="Visa FAQs"
        title={
          <>
            Visa questions,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              answered
            </span>
          </>
        }
      />

      <section className="bg-white pb-24">
        <div className="container-x">
          <CtaBand title="Not sure which visa you need?" text="Tell us your destination and purpose on WhatsApp — we'll guide you honestly and start your file." />
        </div>
      </section>
    </>
  );
}
