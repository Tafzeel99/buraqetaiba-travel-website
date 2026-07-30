import Link from "next/link";
import Image from "next/image";
import Placeholder from "./Placeholder";
import type { Tour } from "@/lib/tours";
import { wa } from "@/lib/site";
import { tourPhotos } from "@/lib/photos";
import { ArrowRight, PinIcon, CalendarIcon, WhatsAppIcon } from "./Icons";

export default function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-ink/[0.07] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/20 hover:shadow-lg2">
      {/* ── Image ─────────────────────────────────────────────────────── */}
      <Link
        href={`/tours/${tour.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`View ${tour.name}`}
      >
        <div className="absolute inset-0 transition-transform duration-[700ms] ease-out group-hover:scale-110">
          {tourPhotos[tour.slug] ? (
            <Image
              src={tourPhotos[tour.slug]}
              alt={tour.imageLabel}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          ) : (
            <Placeholder tone="dark" label={tour.imageLabel} />
          )}
        </div>

        {/* bottom gradient for chip readability */}
        <span
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(6,10,20,0.18) 0%, transparent 30%, transparent 55%, rgba(6,10,20,0.72) 100%)" }}
        />

        {/* ribbon */}
        {tour.tag ? (
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1.5 font-display text-[0.68rem] font-bold uppercase tracking-wide text-white shadow-md2"
            style={{
              background:
                tour.tagType === "luxury"
                  ? "linear-gradient(135deg,#D4AF37,#b8932b)"
                  : "linear-gradient(135deg,#0E69B2,#1F2A86)",
            }}
          >
            {tour.tag}
          </span>
        ) : null}

        {/* duration chip */}
        <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 font-display text-[0.76rem] font-semibold text-white backdrop-blur-md">
          <CalendarIcon className="h-[14px] w-[14px]" />
          {tour.days} · {tour.nights}
        </span>

        {/* price */}
        <span className="absolute bottom-4 right-4 rounded-xl bg-white/95 px-3.5 py-2 text-right shadow-md2 backdrop-blur">
          <span className="block text-[0.6rem] font-semibold uppercase tracking-wide text-ink-faint">
            {tour.price ? "From / person" : "Price"}
          </span>
          <span className="block font-display text-[1.02rem] font-extrabold leading-tight gradient-text">
            {tour.price ?? "On Request"}
          </span>
        </span>
      </Link>

      {/* ── Body ──────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link href={`/tours/${tour.slug}`}>
          <h3 className="text-[1.28rem] leading-tight text-ink transition-colors duration-200 group-hover:text-primary-500">
            {tour.name}
          </h3>
        </Link>

        <p className="mt-2 flex items-center gap-1.5 text-[0.86rem] text-ink-faint">
          <PinIcon className="h-[15px] w-[15px] flex-none text-primary-500" />
          <span className="truncate">{tour.cities.join(" · ")}</span>
        </p>

        <p className="mt-3.5 text-[0.92rem] leading-relaxed text-ink-soft line-clamp-2">{tour.short}</p>

        {/* CTA row */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-ink/[0.07] pt-5">
          <Link
            href={`/tours/${tour.slug}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-display text-[0.9rem] font-bold text-sky-600 hover:text-white bg-sky-50 shadow-md transition-all duration-300 hover:bg-gradient-to-br hover:from-primary-500 hover:to-indigo-700"
          >
            View Details
            <ArrowRight className="h-[17px] w-[17px] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href={wa(`Assalam-o-Alaikum, I'm interested in the ${tour.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Inquire about ${tour.name} on WhatsApp`}
            className="grid h-[46px] w-[46px] flex-none place-items-center rounded-xl text-white shadow-wa transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            style={{ background: "linear-gradient(135deg,#1faf5a,#0e7a6b)" }}
          >
            <WhatsAppIcon className="h-[21px] w-[21px]" />
          </a>
        </div>
      </div>
    </article>
  );
}
