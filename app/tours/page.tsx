import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import TourCard from "@/components/TourCard";
import Faq from "@/components/home/Faq";
import { tours } from "@/lib/tours";
import {
  ShieldIcon,
  HeadsetIcon,
  PriceTagIcon,
  UsersIcon,
  PinIcon,
  CheckIcon,
  PassportIcon,
} from "@/components/Icons";

const trustStrip = [
  { icon: ShieldIcon, title: "Trusted Service", sub: "Verified packages" },
  { icon: HeadsetIcon, title: "24/7 Support", sub: "Always here to help" },
  { icon: PriceTagIcon, title: "Best Prices", sub: "Competitive rates" },
  { icon: UsersIcon, title: "Group Tours", sub: "Join fellow travellers" },
];

const featureCards = [
  { icon: PinIcon, title: "Trusted Suppliers", sub: "We work with the best foreign tour companies" },
  { icon: CheckIcon, title: "Instant Confirmations", sub: "Your tours are booked quickly & smoothly" },
  { icon: PassportIcon, title: "Visa Assistance", sub: "Most of our tours come with visa assistance" },
  { icon: UsersIcon, title: "Dedicated Team", sub: "Our team makes your experience enjoyable" },
];

const tourFaqs = [
  {
    q: "How can I apply for a tourist visa through Buraq e Taiba?",
    a: "Applying for a tourist visa with Buraq e Taiba is simple. Just provide us with the necessary documents, and our team will handle the entire application process for you.",
  },
  {
    q: "Are Buraq e Taiba's Umrah packages customizable?",
    a: "Yes, we offer customizable Umrah packages to suit your specific preferences and requirements.",
  },
  {
    q: "Can I book flights for multiple destinations through Buraq e Taiba?",
    a: "Absolutely! Buraq e Taiba allows you to book flights to multiple destinations, making your travel plans more flexible.",
  },
  {
    q: "What are the payment options available for booking?",
    a: "We accept various payment methods, including credit/debit cards, bank transfers, and mobile wallets, to ensure your convenience.",
  },
  {
    q: "Is travel insurance provided with the international tour packages?",
    a: "Yes, we offer optional travel insurance coverage for added peace of mind during your international travels.",
  },
];

export const metadata: Metadata = {
  title: "International Tours",
  description:
    "Curated, family-friendly international tour packages from Karachi — Türkiye, Dubai, Malaysia, Singapore, Thailand, Indonesia, Vietnam, Azerbaijan and the Maldives, with halal-friendly options.",
  alternates: { canonical: "/tours" },
};

export default function ToursPage() {
  return (
    <>
      <PageHero
        crumb="International Tours"
        title="The world, beautifully arranged"
        subtitle="Experience the world with expertly planned tours, premium services, and memorable adventures."
      />

      <section className="section-pad bg-surface">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              center
              eyebrow="Featured destinations"
              title={
                <>
                  Where would you{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    like to go?
                  </span>
                </>
              }
              lead="Every tour is customisable — adjust nights, hotels and add-ons to suit your family and budget."
            />
          </Reveal>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08}>
                <TourCard tour={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* trust strip */}
      <section className="border-y border-ink/[0.06] bg-surface py-12">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {trustStrip.map((t, i) => (
              <Reveal key={t.title} delay={(i % 4) * 0.06}>
                <div className="flex flex-col items-center text-center">
                  <span className="mb-3.5 grid h-[52px] w-[52px] place-items-center rounded-full bg-primary-500/10 text-primary-500">
                    <t.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-[1.05rem] text-ink">{t.title}</h3>
                  <p className="mt-0.5 text-[0.86rem] text-ink-faint">{t.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* feature cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featureCards.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.07}>
                <div className="group h-full rounded-lg2 border border-ink/[0.07] bg-white p-7 text-center shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-500/15 hover:shadow-md2">
                  <span
                    className="mx-auto mb-5 grid h-[64px] w-[64px] place-items-center rounded-full text-white shadow-glow transition-transform duration-300 group-hover:scale-105"
                    style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2 55%,#1F2A86)" }}
                  >
                    <f.icon className="h-7 w-7" />
                  </span>
                  <h3 className="text-[1.15rem] text-ink">{f.title}</h3>
                  <p className="mx-auto mt-1.5 max-w-[24ch] text-[0.9rem] leading-relaxed text-ink-soft">{f.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq
        items={tourFaqs}
        eyebrow="Questions & Answers"
        title={
          <>
            Frequently{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Asked Questions
            </span>
          </>
        }
      />

      <section className="bg-white pb-24">
        <div className="container-x">
          <CtaBand title="Dreaming of somewhere else?" text="We build custom tours anywhere in the world. Tell us your destination and dates on WhatsApp." />
        </div>
      </section>
    </>
  );
}
