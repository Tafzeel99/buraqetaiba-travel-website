import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import Flag from "@/components/Flag";
import { insurancePlans, getInsurancePlan } from "@/lib/insurance";
import { wa } from "@/lib/site";
import {
  ShieldIcon,
  PlaneIcon,
  BadgeIcon,
  GlobeIcon,
  KaabaIcon,
  ClockIcon,
  CheckIcon,
  PinIcon,
  WhatsAppIcon,
  ArrowRight,
} from "@/components/Icons";

const iconMap = {
  shield: ShieldIcon,
  plane: PlaneIcon,
  badge: BadgeIcon,
  globe: GlobeIcon,
  kaaba: KaabaIcon,
  clock: ClockIcon,
} as const;

export function generateStaticParams() {
  return insurancePlans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plan = getInsurancePlan(slug);
  if (!plan) return { title: "Travel Insurance" };
  return {
    title: plan.name,
    description: `${plan.name} from Pakistan — ${plan.tagline}. ${plan.summary.slice(0, 120)}`,
    alternates: { canonical: `/travel-insurance/${plan.slug}` },
  };
}

export default async function InsuranceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plan = getInsurancePlan(slug);
  if (!plan) notFound();
  const Icon = iconMap[plan.iconKey];
  const quoteHref = wa(`Assalam-o-Alaikum, I'd like a quote for ${plan.name}.`);

  return (
    <>
      <PageHero
        crumb={`Insurance · ${plan.region}`}
        title={plan.name}
        subtitle={plan.overview[0]}
      />

      {/* quick facts */}
      <section className="bg-surface py-10">
        <div className="container-x grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3.5 rounded-lg2 border border-ink/[0.07] bg-white p-4 shadow-sm2">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary-500/10 text-primary-500"><Icon className="h-5 w-5" /></span>
              <span className="leading-tight">
                <span className="block text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">Medical cover</span>
                <span className="block font-display text-[0.96rem] font-semibold text-ink">{plan.medicalCover}</span>
              </span>
            </div>
            <div className="flex items-center gap-3.5 rounded-lg2 border border-ink/[0.07] bg-white p-4 shadow-sm2">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary-500/10 text-primary-500"><PinIcon className="h-5 w-5" /></span>
              <span className="leading-tight">
                <span className="block text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">Region</span>
                <span className="flex items-center gap-1.5 font-display text-[0.96rem] font-semibold text-ink">
                  {plan.region}
                  <span className="flex gap-1">
                    {plan.flags.slice(0, 3).map((f, i) => <Flag key={i} flag={f} className="text-[0.95rem]" />)}
                  </span>
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3.5 rounded-lg2 border border-ink/[0.07] bg-white p-4 shadow-sm2">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary-500/10 text-primary-500"><ClockIcon className="h-5 w-5" /></span>
              <span className="leading-tight">
                <span className="block text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">Issued</span>
                <span className="block font-display text-[0.96rem] font-semibold text-ink">Same day</span>
              </span>
            </div>
          </div>
          <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsAppIcon className="h-[18px] w-[18px]" /> Get a quote
          </a>
        </div>
      </section>

      {/* overview + best for */}
      <section className="section-pad bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <div>
              <span className="eyebrow mb-3 block">Overview</span>
              <h2 className="mb-5 text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-[1.12] text-ink">{plan.tagline}</h2>
              {plan.overview.map((p, i) => (
                <p key={i} className="mb-4 text-[1.02rem] leading-relaxed text-ink-soft">{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-xl2 border border-ink/[0.07] bg-surface p-7">
              <h3 className="mb-4 text-[1.15rem] text-ink">Best for</h3>
              <ul className="flex flex-col gap-3">
                {plan.bestFor.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-[0.96rem] text-ink-soft">
                    <span className="grid h-6 w-6 flex-none place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2)" }}>
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* covered / not covered */}
      <section className="section-pad bg-surface pt-0">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl2 border border-ink/[0.07] bg-white p-7 shadow-sm2 sm:p-9">
              <h3 className="mb-5 flex items-center gap-2.5 text-[1.3rem] text-ink">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-wa/15 text-wa-dark"><CheckIcon className="h-[18px] w-[18px]" /></span>
                What&rsquo;s covered
              </h3>
              <ul className="flex flex-col gap-3">
                {plan.covered.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[0.96rem] text-ink-soft">
                    <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-md bg-primary-500/10 text-primary-500"><CheckIcon className="h-3 w-3" /></span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-xl2 border border-ink/[0.07] bg-white p-7 shadow-sm2 sm:p-9">
              <h3 className="mb-5 flex items-center gap-2.5 text-[1.3rem] text-ink">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink/8 text-ink-faint">×</span>
                Not covered
              </h3>
              <ul className="flex flex-col gap-3">
                {plan.notCovered.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[0.96rem] text-ink-soft">
                    <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-md bg-ink/8 text-ink-faint">×</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* durations + destinations */}
      <section className="section-pad bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <span className="eyebrow mb-3 block">Duration Options</span>
              <h3 className="mb-5 text-[1.4rem] text-ink">Cover for as long as you need</h3>
              <div className="flex flex-wrap gap-2.5">
                {plan.durations.map((d) => (
                  <span key={d} className="rounded-full border border-ink/10 bg-surface px-4 py-2 font-display text-[0.88rem] font-semibold text-ink">{d}</span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <span className="eyebrow eyebrow-gold mb-3 block">Destinations</span>
              <h3 className="mb-5 text-[1.4rem] text-ink">Where you&rsquo;re protected</h3>
              <div className="flex flex-wrap gap-2.5">
                {plan.destinations.map((d) => (
                  <span key={d} className="flex items-center gap-1.5 rounded-full border border-primary-500/15 bg-primary-500/[0.06] px-4 py-2 font-display text-[0.88rem] font-semibold text-primary-500">
                    <PinIcon className="h-[14px] w-[14px]" /> {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* other plans */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold text-ink">Other insurance plans</h2>
            <Link href="/travel-insurance" className="btn btn-outline btn-sm">All plans <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {insurancePlans.filter((p) => p.slug !== plan.slug).map((p) => (
              <Link key={p.slug} href={`/travel-insurance/${p.slug}`} className="rounded-full border border-ink/10 bg-white px-5 py-2.5 font-display text-[0.92rem] font-semibold text-ink shadow-sm transition-colors hover:border-primary-500/30 hover:text-primary-500">
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={plan.faqs} eyebrow="Insurance FAQs" title={`${plan.name} — FAQs`} />

      <section className="bg-white pb-24">
        <div className="container-x">
          <CtaBand
            title={`Get covered for ${plan.region} today`}
            text="Share your destination, dates and travellers on WhatsApp — we'll send the right policy and premium within minutes."
          />
        </div>
      </section>
    </>
  );
}
