import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Placeholder from "@/components/Placeholder";
import CtaBand from "@/components/CtaBand";
import { tours, getTour } from "@/lib/tours";
import { wa } from "@/lib/site";
import { tourPhotos, tourGalleryPhotos } from "@/lib/photos";
import {
  CheckIcon,
  CalendarIcon,
  PinIcon,
  ClockIcon,
  WhatsAppIcon,
  ArrowRight,
} from "@/components/Icons";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return { title: "Tour Not Found" };
  return {
    title: `${tour.country} Tour Package`,
    description: `${tour.country} tour from Karachi — ${tour.days}, ${tour.cities.join(", ")}. ${tour.overview.slice(0, 120)}`,
    alternates: { canonical: `/tours/${tour.slug}` },
  };
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const quick = [
    { icon: CalendarIcon, label: "Duration", value: tour.days },
    { icon: PinIcon, label: "Cities", value: tour.cities.join(" · ") },
    { icon: ClockIcon, label: "Best time", value: tour.bestTime },
  ];

  return (
    <>
      <PageHero
        crumb={`Tours · ${tour.country}`}
        title={`${tour.country} — ${tour.tagline}`}
        subtitle={tour.overview}
      />

      {/* quick facts + price */}
      <section className="bg-surface py-10">
        <div className="container-x grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-3">
            {quick.map((q) => (
              <div key={q.label} className="flex items-center gap-3.5 rounded-lg2 border border-ink/[0.07] bg-white p-4 shadow-sm2">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary-500/10 text-primary-500">
                  <q.icon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">{q.label}</span>
                  <span className="block font-display text-[0.96rem] font-semibold text-ink">{q.value}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-5 rounded-lg2 border border-ink/[0.07] bg-white p-5 shadow-sm2 lg:flex-col lg:items-start">
            <div>
              <span className="text-[0.72rem] font-semibold uppercase tracking-wide text-ink-faint">From / person</span>
              <div className="font-display text-[1.7rem] font-extrabold leading-none gradient-text">
                {tour.price ?? "On request"}
              </div>
            </div>
            <a
              href={wa(`I'd like to book the ${tour.country} tour (${tour.days}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm"
            >
              <WhatsAppIcon className="h-4 w-4" /> Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* gallery */}
      <section className="bg-white pt-12">
        <div className="container-x">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {tour.gallery.map((g, i) => {
              const photo =
                tourGalleryPhotos[tour.slug]?.[i] ??
                (i === 0 ? tourPhotos[tour.slug] : undefined);
              return (
                <Reveal key={g} delay={(i % 4) * 0.06}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg2 shadow-sm2">
                    {photo ? (
                      <Image
                        src={photo}
                        alt={g}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover"
                      />
                    ) : (
                      <Placeholder tone="dark" label={g} />
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* highlights + itinerary */}
      <section className="section-pad bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* highlights */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow mb-[18px] block">Trip Highlights</span>
              <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-[1.1] text-ink">
                What makes this trip special
              </h2>
              <ul className="mt-6 flex flex-col gap-3.5">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-[24px] w-[24px] flex-none place-items-center rounded-lg bg-primary-500/10 text-primary-500">
                      <CheckIcon className="h-[14px] w-[14px]" />
                    </span>
                    <span className="text-[0.98rem] text-ink-soft">{h}</span>
                  </li>
                ))}
              </ul>
              <a
                href={wa(`Please share full details & pricing for the ${tour.country} tour.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg mt-8"
              >
                Get full itinerary & quote
                <ArrowRight className="h-[18px] w-[18px]" />
              </a>
            </div>
          </Reveal>

          {/* itinerary */}
          <Reveal delay={0.1}>
            <div>
              <span className="eyebrow eyebrow-gold mb-[18px] block">Day-by-Day</span>
              <h2 className="mb-8 text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-[1.1] text-ink">
                Your {tour.days} itinerary
              </h2>
              <ol className="relative flex flex-col gap-6 border-l-2 border-ink/10 pl-7">
                {tour.itinerary.map((d) => (
                  <li key={d.day} className="relative">
                    <span
                      className="absolute -left-[37px] grid h-7 w-7 place-items-center rounded-full font-display text-[0.74rem] font-bold text-white shadow-glow"
                      style={{ background: "linear-gradient(135deg,#37A4D9,#1F2A86)" }}
                    >
                      {d.day}
                    </span>
                    <h3 className="text-[1.12rem] text-ink">{d.title}</h3>
                    <p className="mt-1 text-[0.94rem] leading-relaxed text-ink-soft">{d.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* inclusions / exclusions */}
      <section className="section-pad bg-surface">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl2 border border-ink/[0.07] bg-white p-7 shadow-sm2 sm:p-9">
              <h3 className="mb-5 flex items-center gap-2.5 text-[1.3rem] text-ink">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-wa/15 text-wa-dark">
                  <CheckIcon className="h-[18px] w-[18px]" />
                </span>
                What&rsquo;s included
              </h3>
              <ul className="flex flex-col gap-3">
                {tour.inclusions.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[0.96rem] text-ink-soft">
                    <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-md bg-primary-500/10 text-primary-500">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-xl2 border border-ink/[0.07] bg-white p-7 shadow-sm2 sm:p-9">
              <h3 className="mb-5 flex items-center gap-2.5 text-[1.3rem] text-ink">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink/8 text-ink-faint">×</span>
                Not included
              </h3>
              <ul className="flex flex-col gap-3">
                {tour.exclusions.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[0.96rem] text-ink-soft">
                    <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-md bg-ink/8 text-ink-faint">×</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* other tours */}
      <section className="bg-white section-pad">
        <div className="container-x">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold text-ink">Explore other destinations</h2>
            <Link href="/tours" className="btn btn-outline btn-sm">All tours <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {tours.filter((t) => t.slug !== tour.slug).map((t) => (
              <Link
                key={t.slug}
                href={`/tours/${t.slug}`}
                className="rounded-full border border-ink/10 bg-surface px-5 py-2.5 font-display text-[0.92rem] font-semibold text-ink transition-colors duration-200 hover:border-primary-500/30 hover:text-primary-500"
              >
                {t.country}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-24">
        <div className="container-x">
          <CtaBand
            title={`Ready for ${tour.country}?`}
            text="Send your dates and group size on WhatsApp — we'll reply with a tailored quote and the best available fares."
          />
        </div>
      </section>
    </>
  );
}
