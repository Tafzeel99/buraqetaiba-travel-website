import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import Flag from "@/components/Flag";
import { wa } from "@/lib/site";
import { insurancePlans } from "@/lib/insurance";
import {
  ShieldIcon,
  PlaneIcon,
  BadgeIcon,
  GlobeIcon,
  KaabaIcon,
  ClockIcon,
  CheckIcon,
  ArrowRight,
  WhatsAppIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Travel Insurance",
  description:
    "Affordable travel insurance for Umrah, visit visas and international tours from Karachi — medical cover, trip protection and Schengen-compliant policies arranged in minutes.",
  alternates: { canonical: "/travel-insurance" },
};

const iconMap = {
  shield: ShieldIcon,
  plane: PlaneIcon,
  badge: BadgeIcon,
  globe: GlobeIcon,
  kaaba: KaabaIcon,
  clock: ClockIcon,
} as const;

const covers = [
  "Emergency medical treatment & hospitalisation",
  "Emergency evacuation & repatriation",
  "Trip cancellation & curtailment",
  "Flight delay & missed departure",
  "Lost, stolen or delayed baggage",
  "24/7 global emergency assistance",
];

const insuranceFaqs = [
  { q: "Is travel insurance required for Umrah?", a: "Saudi Arabia includes basic insurance with most Umrah/Hajj visas, but we strongly recommend additional medical cover for peace of mind. We'll advise what's best for your trip." },
  { q: "Will the policy be accepted for my Schengen/UK visa?", a: "Yes. We issue embassy-compliant policies with the required €30,000+ medical cover and a certificate you can submit directly with your visa application." },
  { q: "How quickly can I get a policy?", a: "Most policies are issued the same day — often within an hour on WhatsApp once you share traveller details and dates." },
  { q: "Can I insure my whole family on one plan?", a: "Yes, family and group plans are available and usually work out cheaper per person. Just tell us the number and ages of travellers." },
];

export default function TravelInsurancePage() {
  return (
    <>
      <PageHero
        crumb="Travel Insurance"
        title="Travel protected, travel with peace of mind"
        subtitle="Affordable, embassy-compliant travel insurance for Umrah, visit visas and holidays — medical cover, trip protection and 24/7 assistance, arranged in minutes."
      />

      {/* plans */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              center
              eyebrow="Coverage Options"
              title={
                <>
                  A plan for{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    every journey
                  </span>
                </>
              }
              lead="Pick the cover that matches your trip — we'll confirm the exact premium for your dates and travellers on WhatsApp."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {insurancePlans.map((p, i) => {
              const Icon = iconMap[p.iconKey];
              return (
                <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                  <Link
                    href={`/travel-insurance/${p.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-ink/[0.07] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/20 hover:shadow-lg2"
                  >
                    {/* gradient accent top bar */}
                    <span
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: "linear-gradient(90deg,#37A4D9,#0E69B2,#1F2A86)" }}
                    />

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      {/* icon + medical badge */}
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <span
                          className="grid h-[54px] w-[54px] flex-none place-items-center rounded-2xl text-white shadow-glow transition-transform duration-300 group-hover:scale-105"
                          style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2 55%,#1F2A86)" }}
                        >
                          <Icon className="h-7 w-7" />
                        </span>
                        <span
                          className="rounded-full px-3 py-1.5 font-display text-[0.72rem] font-bold text-black bg-sky-50 shadow-sm"      
                        >
                          {p.medicalCover}
                        </span>
                      </div>

                      {/* flags */}
                      <div className="mb-3 flex flex-wrap items-center gap-1.5">
                        {p.flags.map((f, idx) => (
                          <Flag key={idx} flag={f} className="text-[1.05rem] shadow-sm" />
                        ))}
                        <span className="ml-1 text-[0.74rem] font-semibold uppercase tracking-wide text-ink-faint">{p.region}</span>
                      </div>

                      <h3 className="mb-2 text-[1.2rem] leading-tight text-ink transition-colors group-hover:text-primary-500">{p.name}</h3>
                      <p className="text-[0.92rem] leading-relaxed text-ink-soft">{p.summary}</p>

                      <ul className="mt-5 flex flex-col gap-2.5 border-t border-ink/[0.07] pt-5">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-2.5 text-[0.9rem] font-medium text-ink">
                            <span className="grid h-[20px] w-[20px] flex-none place-items-center rounded-md text-white" style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2)" }}>
                              <CheckIcon className="h-3 w-3" />
                            </span>
                            {pt}
                          </li>
                        ))}
                      </ul>

                      {/* CTA footer */}
                      <span className="mt-6 inline-flex items-center justify-between rounded-xl border border-primary-500/15 bg-primary-500/[0.05] px-4 py-3 font-display text-[0.88rem] font-bold text-primary-500 transition-colors duration-200 group-hover:bg-primary-500/10">
                        View details & get a quote
                        <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* what's covered */}
      <section className="section-pad relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-850">
        <div className="glow h-[420px] w-[420px] -right-[8%] top-0 bg-[radial-gradient(circle,#0E69B2,transparent_70%)] opacity-50" />
        <div className="container-x on-dark relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeader
                gold
                eyebrow="What's covered"
                title={
                  <>
                    Real protection{" "}
                    <span
                      style={{
                        background: "linear-gradient(135deg, #37A4D9, #0E69B2)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      when it matters
                    </span>
                  </>
                }
                lead="From a medical emergency abroad to a delayed flight or lost bag, the right policy means you're never stranded or out of pocket."
                className="text-[#AEBBDA]"
              />
              <a href={wa("I'd like a travel insurance consultation.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg mt-7">
                <WhatsAppIcon className="h-[19px] w-[19px]" /> Free insurance advice
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-3.5">
              {covers.map((s) => (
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

      <Faq items={insuranceFaqs} eyebrow="Insurance FAQs" title="Insurance questions, answered" />

      <section className="bg-white pb-24">
        <div className="container-x">
          <CtaBand
            title="Travelling soon? Get covered today."
            text="Share your destination, dates and travellers on WhatsApp — we'll send the right policy and premium within minutes."
          />
        </div>
      </section>
    </>
  );
}
