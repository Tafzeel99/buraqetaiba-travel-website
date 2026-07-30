import Link from "next/link";
import Reveal from "@/components/Reveal";
import Flag from "@/components/Flag";
import { ArrowRight, ClockIcon } from "@/components/Icons";

const featuredVisas = [
  { name: "USA", slug: "usa", time: "3–14 days", flag: "🇺🇸" },
  { name: "Dubai (UAE)", slug: "dubai", time: "2–4 days", flag: "🇦🇪" },
  { name: "United Kingdom", slug: "uk", time: "3–6 weeks", flag: "🇬🇧" },
  { name: "Schengen", slug: "schengen", time: "2–4 weeks", flag: "🇪🇺" },
  { name: "Türkiye", slug: "turkey", time: "3–10 days", flag: "🇹🇷" },
  { name: "Malaysia", slug: "malaysia", time: "3–5 days", flag: "🇲🇾" },
];

export default function VisaTeaser() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[560px]">
              <span className="eyebrow mb-[18px] block">Visa Services</span>
              <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-ink">
                Worldwide visas,{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  expertly handled
                </span>
              </h2>
            </div>
            <Link href="/visa" className="btn btn-outline">
              All visa destinations
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {featuredVisas.map((v, i) => (
            <Reveal key={v.slug} delay={(i % 6) * 0.06}>
              <Link
                href={`/visa/${v.slug}`}
                className="group flex h-full flex-col items-center rounded-lg2 border border-ink/[0.07] bg-white p-5 text-center shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-500/25 hover:shadow-md2"
              >
                <span className="grid h-[56px] w-[56px] place-items-center rounded-2xl border border-ink/[0.07] bg-surface transition-transform duration-300 group-hover:scale-105">
                  <Flag flag={v.flag} className="text-[1.8rem] shadow-sm" />
                </span>
                <h3 className="mt-3.5 text-[0.98rem] leading-tight text-ink transition-colors group-hover:text-primary-500">
                  {v.name}
                </h3>
                <span className="mt-2 flex items-center gap-1 rounded-full bg-primary-500/[0.07] px-2.5 py-1 text-[0.7rem] font-semibold text-primary-500">
                  <ClockIcon className="h-3 w-3" /> {v.time}
                </span>
                <span className="mt-3 inline-flex items-center gap-1 font-display text-[0.8rem] font-bold text-primary-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  View requirements <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
