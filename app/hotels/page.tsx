import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import { hotels } from "@/lib/content";
import { wa } from "@/lib/site";
import { WhatsAppIcon, CheckIcon } from "@/components/Icons";
import HotelList from "@/components/hotels/HotelList";

export const metadata: Metadata = {
  title: "Hotels in Makkah & Madinah",
  description:
    "Book premium Haram-view and nearby hotels in Makkah & Madinah at negotiated rates — from comfortable 4★ stays to luxury 5★ suites, reserved through Buraq e Taiba.",
  alternates: { canonical: "/hotels" },
};

const perks = [
  "Haram-view & walking-distance options",
  "Negotiated rates below public prices",
  "Flexible room sharing (quad, triple, double)",
  "Free cancellation on selected stays",
  "Confirmed vouchers on WhatsApp",
  "Bundled with flights & transport on request",
];

const hotelFaqs = [
  { q: "Can I book a hotel only, without a full package?", a: "Yes. We arrange standalone hotel reservations in Makkah and Madinah, or bundle them with flights, visa and transport — whatever suits you." },
  { q: "How close are the hotels to the Haram?", a: "Each hotel card shows its distance. We offer everything from direct Haram-access towers to comfortable, value stays a short walk or shuttle away." },
  { q: "Why is pricing 'contact for rate'?", a: "Hotel rates change daily with season and availability. We quote you a live, negotiated rate on WhatsApp so you always get the best current price." },
  { q: "Can I share a room to reduce cost?", a: "Absolutely. We arrange quad, triple and double sharing to fit your group and budget — just tell your advisor how many travellers." },
];

export default function HotelsPage() {
  return (
    <>
      <PageHero
        crumb="Hotels"
        arabic="لَبَّيْكَ اللّٰهُمَّ لَبَّيْك"
        title="Stay steps away from the Haramain"
        subtitle="Hand-picked hotels in Makkah and Madinah at negotiated rates — from comfortable family stays to luxury Haram-view suites, reserved and confirmed for you."
      />

      {/* hotels grid */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              center
              eyebrow="Featured Stays"
              title={
                <>
                  Premium hotels,{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    honest rates
                  </span>
                </>
              }
              lead="Tap Enquire for a live, negotiated rate on your dates and room sharing — no obligation."
            />
          </Reveal>

          <div className="mt-12">
            <HotelList hotels={hotels} />
          </div>
        </div>
      </section>

      {/* perks */}
      <section className="section-pad relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-850">
        <div className="glow h-[420px] w-[420px] -left-[8%] top-0 bg-[radial-gradient(circle,#0E69B2,transparent_70%)] opacity-50" />
        <div className="container-x on-dark relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeader
                gold
                eyebrow="Why book with us"
                title={
                  <>
                    The right room,{" "}
                    <span
                      style={{
                        background: "linear-gradient(135deg, #37A4D9, #0E69B2)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      the right price
                    </span>
                  </>
                }
                lead="We hold rates with hotels across Makkah and Madinah, so you get a great stay near the Haram without overpaying."
                className="text-[#AEBBDA]"
              />
              <a href={wa("I'd like help booking a hotel in Makkah/Madinah.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg mt-7">
                <WhatsAppIcon className="h-[19px] w-[19px]" /> Get hotel rates
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-3.5">
              {perks.map((s) => (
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
        items={hotelFaqs}
        eyebrow="Hotel FAQs"
        title={
          <>
            Hotel questions,{" "}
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
          <CtaBand
            title="Need a room near the Haram?"
            text="Send us your city, dates and number of travellers on WhatsApp — we'll reply with live rates and options."
          />
        </div>
      </section>
    </>
  );
}
