import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import VisaSearchList from "@/components/visa/VisaSearchList";
import { wa } from "@/lib/site";
import { CheckIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Visa Services",
  description:
    "Worldwide visa assistance from Karachi — Saudi Arabia, UAE, UK, Schengen Europe, Türkiye, Malaysia and beyond.",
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

      {/* visa types with live search bar */}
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
              lead="Type any country name below or browse our supported visa destinations."
            />
          </Reveal>
          <div className="mt-8">
            <Reveal delay={0.1}>
              <VisaSearchList featuredVisas={visas} otherVisas={otherVisas} />
            </Reveal>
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
