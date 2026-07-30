import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import Placeholder from "@/components/Placeholder";
import CtaBand from "@/components/CtaBand";
import { whyUs, stats } from "@/lib/content";
import { CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Buraq e Taiba Travel & Tours — a Karachi-based travel agency trusted by thousands of Pakistani families for Umrah, visas and international tours.",
  alternates: { canonical: "/about" },
};

const promises = [
  "Honest, transparent pricing — always",
  "People who have walked the journey themselves",
  "Support in Urdu & English, before and after you travel",
  "Your family treated like our own",
];

const leadership = [
  {
    name: "Muhammad Kazim Khan",
    role: "Chief Executive Officer",
    sub: "Founder",
    bio: "Leading Buraq e Taiba with a vision to make world-class travel — and above all a comfortable, spiritually focused Umrah — accessible, honest and effortless for every Pakistani family.",
  },
  {
    name: "Tafzeel Ahmed Khan",
    role: "Director",
    sub: "S/O Muhammad Kazim Khan",
    bio: "Overseeing operations and partnerships to ensure every journey — from Umrah to international tours — is delivered with care and reliability.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="A name Karachi families trust"
        subtitle="For over a decade, Buraq e Taiba has arranged the most meaningful journeys of people's lives — with care, honesty and attention to every detail."
      />

      {/* story */}
      <section className="section-pad bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-xl2 shadow-lg2" style={{ aspectRatio: "5 / 4" }}>
              <Placeholder tone="dark" label="Team / office photo" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <SectionHeader
                eyebrow="Our story"
                title={
                  <>
                    Built on trust,{" "}
                    <span
                      style={{
                        background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      guided by faith
                    </span>
                  </>
                }
                lead="What began as a small Karachi agency has grown into a trusted travel partner for thousands — but our promise hasn't changed."
              />
              <p className="mt-4 text-ink-soft">
                We know that for most families, an Umrah trip or a long-awaited holiday is a once-in-a-lifetime
                investment. That&rsquo;s why we treat every booking with the same care we&rsquo;d want for our own
                parents and children — clear pricing, hand-checked hotels, and a real person to call when it matters.
              </p>
              <ul className="mt-6 grid gap-3.5">
                {promises.map((p) => (
                  <li key={p} className="flex items-center gap-3.5">
                    <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-lg bg-primary-500/10 text-primary-500">
                      <CheckIcon className="h-[15px] w-[15px]" />
                    </span>
                    <span className="font-display font-medium text-ink">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-850 py-20">
        <div className="glow h-[420px] w-[420px] -left-[10%] top-0 bg-[radial-gradient(circle,#0E69B2,transparent_70%)] opacity-50" />
        <div className="container-x relative z-10">
          <Reveal>
            <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="bg-gradient-to-br from-white to-sky-300 bg-clip-text font-display text-[clamp(2.2rem,4vw,3.2rem)] font-extrabold leading-none text-transparent">
                    {s.num}
                  </div>
                  <div className="mt-2 text-[0.92rem] text-[#A9B7D9]">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* vision */}
      <section className="section-pad bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <div>
              <span className="eyebrow eyebrow-gold mb-[18px] block">Our Vision</span>
              <p className="mb-5 font-arabic text-[1.6rem] leading-relaxed" style={{ color: "#D4AF37" }}>
                لَبَّيْكَ اللّٰهُمَّ لَبَّيْك
              </p>
              <h2 className="text-[clamp(1.8rem,3.3vw,2.6rem)] font-bold leading-[1.12] text-ink">
                To make every{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Umrah journey
                </span>{" "}
                effortless and spiritually focused
              </h2>
              <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-soft">
                At Buraq e Taiba, our deepest purpose is to serve the guests of Allah. We envision a service where
                every pilgrim — young or old — reaches the Haramain with complete peace of mind, free from the worry
                of visas, hotels or transport, so their heart and mind stay devoted to worship.
              </p>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
                From your first WhatsApp message to your safe return home, we handle every detail with honesty and
                care — because arranging someone&rsquo;s sacred journey is an amaanah we never take lightly.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { t: "Steps from the Haram", s: "Hand-picked hotels close to Makkah & Madinah for maximum ibadah time." },
                { t: "Guided every step", s: "Ziyarat, transport and support so nothing distracts from your worship." },
                { t: "Care for elders", s: "Special attention and comfort arrangements for elderly pilgrims." },
                { t: "An amaanah, not a booking", s: "We treat your sacred journey with the seriousness it deserves." },
              ].map((v) => (
                <div key={v.t} className="rounded-xl2 border border-ink/[0.07] bg-surface p-6">
                  <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-primary-500/10 text-primary-500">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mb-1.5 text-[1.05rem] text-ink">{v.t}</h3>
                  <p className="text-[0.9rem] leading-relaxed text-ink-soft">{v.s}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* leadership */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              center
              eyebrow="Leadership"
              title={
                <>
                  The people{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    behind Buraq e Taiba
                  </span>
                </>
              }
              lead="A dedicated team guiding every journey with experience, integrity and genuine care."
            />
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-[860px] gap-6 sm:grid-cols-2">
            {leadership.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.1}>
                <article className="group flex h-full flex-col items-center rounded-xl2 border border-ink/[0.07] bg-white p-8 text-center shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-500/15 hover:shadow-md2">
                  {/* avatar with initials */}
                  <span
                    className="grid h-[92px] w-[92px] place-items-center rounded-full font-display text-[1.9rem] font-extrabold text-white shadow-glow"
                    style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2 55%,#1F2A86)" }}
                  >
                    {l.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </span>
                  <h3 className="mt-5 text-[1.3rem] text-ink">{l.name}</h3>
                  <span className="mt-1 inline-block rounded-full bg-primary-500/10 px-3.5 py-1 font-display text-[0.8rem] font-semibold text-primary-500">
                    {l.role}
                  </span>
                  {l.sub ? (
                    <span className="mt-1.5 block text-[0.82rem] text-ink-faint">{l.sub}</span>
                  ) : null}
                  <p className="mt-4 text-[0.94rem] leading-relaxed text-ink-soft">{l.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* values */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeader
              center
              eyebrow="What we stand for"
              title={
                <>
                  The values{" "}
                  <span
                    style={{
                      background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    behind every booking
                  </span>
                </>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 0.08}>
                <article className="h-full rounded-lg2 border border-ink/10 bg-white p-7 shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md2">
                  <span className="mb-5 grid h-[56px] w-[56px] place-items-center rounded-[15px] border border-ink/10 bg-gradient-to-br from-surface-2 to-white text-primary-500">
                    <w.icon className="h-[27px] w-[27px]" />
                  </span>
                  <h3 className="mb-2 text-[1.16rem]">{w.title}</h3>
                  <p className="text-[0.94rem] text-ink-soft">{w.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface pb-24">
        <div className="container-x">
          <CtaBand title="Let's plan something meaningful" text="Whether it's Umrah, a visa or a family holiday — start the conversation on WhatsApp today." />
        </div>
      </section>
    </>
  );
}
