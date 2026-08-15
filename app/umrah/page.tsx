import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import CustomUmrahSection from "@/components/home/CustomUmrahSection";
import ZiyaratGuide from "@/components/ziyarat/ZiyaratGuide";
import { faqs } from "@/lib/content";
import { getPackages } from "@/lib/db";
import { CheckIcon, PassportIcon, PlaneIcon, HotelIcon, BusIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Umrah Packages & Ziyarat Guide",
  description:
    "Affordable to 5-star Umrah packages from Karachi with interactive Ziyarat guide for Makkah, Madinah, Taif & Badar.",
  alternates: { canonical: "/umrah" },
};

const inclusions = [
  { t: "Umrah Visa", s: "Processing & approval handled end-to-end." },
  { t: "Return Flights", s: "Direct & connecting options from Karachi." },
  { t: "Hotels", s: "Haram-view & nearby, from 3★ to 5★." },
  { t: "Transport", s: "Airport pickup and inter-city transfers." },
  { t: "Ziyarat Tours", s: "Guided visits to historic sites with expert guiders." },
  { t: "24/7 Support", s: "A dedicated advisor on WhatsApp throughout." },
];

const steps = [
  { icon: PassportIcon, t: "Inquire", s: "Message us your dates, budget and travellers." },
  { icon: HotelIcon, t: "Choose", s: "We send tailored package options to compare." },
  { icon: PlaneIcon, t: "Confirm", s: "Pay securely — installments available." },
  { icon: BusIcon, t: "Travel", s: "We handle visa, hotels & transport. You worship." },
];

export default async function UmrahPage() {
  const packages = await getPackages();
  return (
    <>
      <PageHero
        crumb="Umrah Packages"
        arabic="لَبَّيْكَ اللّٰهُمَّ لَبَّيْك"
        title="Umrah packages crafted around your family"
        subtitle="From economy to luxury — every package includes visa, flights, hand-picked hotels, transport and ziyarat, with transparent all-inclusive pricing."
        image="/images/banners/umrah.png"
        imageAlt="Umrah Packages — Buraq e Taiba"
      />

      {/* packages */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              eyebrow="Choose your package"
              title={
                <>
                  Pick the{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    experience that fits
                  </span>
                </>
              }
              lead="Prices are starting points per person and adjust with season, hotel and room sharing. Tap Inquire for a live quote."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.id || p.name} delay={i * 0.08}>
                <PackageCard pkg={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Ziyarat Guide below Umrah Packages */}
      <section className="bg-navy-950 border-y border-navy-800">
        <ZiyaratGuide />
      </section>

      {/* make your own umrah */}
      <CustomUmrahSection />

      {/* inclusions */}
      <section className="section-pad bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-xl2 shadow-lg2" style={{ aspectRatio: "5 / 4" }}>
              <Image
                src="/images/umrah/ramadan-special.jpg"
                alt="Masjid al-Haram, Makkah"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <SectionHeader
                eyebrow="What's included"
                title={
                  <>
                    Everything{" "}
                    <span
                      style={{
                        background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      taken care of
                    </span>
                  </>
                }
                lead="No hidden extras. Every package is built so you arrive, worship, and return with total peace of mind."
              />
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {inclusions.map((it) => (
                  <li key={it.t} className="flex items-start gap-3.5">
                    <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-lg bg-primary-500/10 text-primary-500">
                      <CheckIcon className="h-[15px] w-[15px]" />
                    </span>
                    <span className="leading-tight">
                      <span className="block font-display font-semibold text-ink">{it.t}</span>
                      <span className="text-[0.9rem] text-ink-soft">{it.s}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* steps */}
      <section className="section-pad relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-850">
        <div className="glow h-[420px] w-[420px] -left-[10%] top-0 bg-[radial-gradient(circle,#37A4D9,transparent_70%)] opacity-50" />
        <div className="container-x on-dark relative z-10">
          <Reveal>
            <SectionHeader
              center
              gold
              eyebrow="How it works"
              title={
                <>
                  Booked in{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #37A4D9, #0E69B2)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    four simple steps
                  </span>
                </>
              }
              className="text-[#AEBBDA]"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={(i % 4) * 0.08}>
                <div className="glass-dark relative h-full rounded-lg2 p-7">
                  <span className="absolute right-5 top-4 font-display text-[2.4rem] font-extrabold text-white/10">
                    0{i + 1}
                  </span>
                  <span className="mb-4 grid h-[50px] w-[50px] place-items-center rounded-[13px] text-white" style={{ background: "linear-gradient(140deg,#37A4D9,#0E69B2)" }}>
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mb-2 text-[1.08rem] text-white">{s.t}</h3>
                  <p className="text-[0.92rem] text-[#A9B7D9]">{s.s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq
        items={faqs}
        eyebrow="Umrah FAQs"
        title={
          <>
            Umrah questions,{" "}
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
          <CtaBand title="Ready for your Umrah journey?" text="Send your dates and group size on WhatsApp — we'll reply with a tailored quote within the hour." />
        </div>
      </section>
    </>
  );
}
