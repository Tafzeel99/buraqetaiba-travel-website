import Image from "next/image";
import Link from "next/link";
import Placeholder from "./Placeholder";
import { wa } from "@/lib/site";
import {
  PinIcon,
  PlaneIcon,
  HotelIcon,
  WhatsAppIcon,
  ArrowRight,
} from "./Icons";
import { clsx } from "@/lib/clsx";
import type { Pkg } from "@/lib/db";
import { umrahPhotos } from "@/lib/photos";

export default function PackageCard({ pkg }: { pkg: Pkg }) {
  const detailUrl = `/umrah/${pkg.id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg2 border border-ink/[0.07] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/15 hover:shadow-lg2">
      <Link href={detailUrl} className="relative aspect-[16/11] overflow-hidden block">
        <div className="absolute inset-0 transition-transform duration-[600ms] ease-out group-hover:scale-110">
          {pkg.imageUrl || umrahPhotos[pkg.name] ? (
            <Image
              src={pkg.imageUrl || umrahPhotos[pkg.name]}
              alt={pkg.imageLabel}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          ) : (
            <Placeholder tone="dark" label={pkg.imageLabel} />
          )}
        </div>
        <span className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(10,15,28,0.35))" }} />

        {/* Badge */}
        <span
          className={clsx(
            "absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-[0.78rem] font-semibold shadow-sm2 backdrop-blur",
            pkg.badgeGold ? "text-[#1a1408]" : "glass-light text-ink"
          )}
          style={
            pkg.badgeGold
              ? { background: "linear-gradient(135deg, #DFC45A, #D4AF37)" }
              : undefined
          }
        >
          {pkg.badge}
        </span>
        {/* Duration Badge */}
        <span className="glass-light absolute right-3.5 top-3.5 flex items-center justify-center rounded-full px-3 py-1.5 font-display text-[0.78rem] font-bold text-ink shadow-sm2 backdrop-blur">
          {pkg.days}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <Link href={detailUrl}>
          <h3 className="mb-0.5 text-[1.22rem] font-bold text-ink leading-tight hover:text-primary-600 transition-colors">{pkg.name}</h3>
        </Link>
        <p className="mb-2 flex items-center gap-1.5 text-[0.82rem] text-ink-faint">
          <PinIcon className="h-[14px] w-[14px]" /> {pkg.location}
        </p>

        {/* Prices in Separate Boxes */}
        <div className="grid grid-cols-4 gap-1.5 mb-2">
          <div className="bg-sky-50/50 border border-sky-100/50 rounded-lg p-1.5 text-center">
            <span className="block text-[0.58rem] font-bold text-slate-400 uppercase tracking-wider">Sharing</span>
            <span className="block text-[0.78rem] font-extrabold text-primary-700 mt-0.5 leading-none">{pkg.priceSharing ? pkg.priceSharing.replace(/PKR\s*/i, "") : "-"}</span>
          </div>
          <div className="bg-sky-50/50 border border-sky-100/50 rounded-lg p-1.5 text-center">
            <span className="block text-[0.58rem] font-bold text-slate-400 uppercase tracking-wider">Quad</span>
            <span className="block text-[0.78rem] font-extrabold text-primary-700 mt-0.5 leading-none">{pkg.priceQuad ? pkg.priceQuad.replace(/PKR\s*/i, "") : "-"}</span>
          </div>
          <div className="bg-sky-50/50 border border-sky-100/50 rounded-lg p-1.5 text-center">
            <span className="block text-[0.58rem] font-bold text-slate-400 uppercase tracking-wider">Triple</span>
            <span className="block text-[0.78rem] font-extrabold text-primary-700 mt-0.5 leading-none">{pkg.priceTriple ? pkg.priceTriple.replace(/PKR\s*/i, "") : "-"}</span>
          </div>
          <div className="bg-sky-50/50 border border-sky-100/50 rounded-lg p-1.5 text-center">
            <span className="block text-[0.58rem] font-bold text-slate-400 uppercase tracking-wider">Double</span>
            <span className="block text-[0.78rem] font-extrabold text-primary-700 mt-0.5 leading-none">{pkg.priceDouble ? pkg.priceDouble.replace(/PKR\s*/i, "") : "-"}</span>
          </div>
        </div>

        {/* Detailed Package Info */}
        <div className="mb-3 space-y-1.5 border-y border-ink/8 py-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="grid h-[22px] w-[22px] place-items-center rounded bg-slate-50 text-slate-600"><HotelIcon className="h-3.5 w-3.5" /></span>
              <div>
                <span className="block text-[0.62rem] uppercase font-bold text-slate-400 leading-none mb-0.5">Makkah Hotel</span>
                <span className="text-xs font-bold text-ink leading-none">{pkg.hotelMakkah || "-"} <span className="text-[9px] text-slate-400 font-normal">({pkg.hotelMakkahDist || "-"})</span></span>
              </div>
            </div>
            {pkg.hotelMakkahDriveLink && (
              <a
                href={pkg.hotelMakkahDriveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold text-primary-600 hover:text-indigo-700 bg-primary-50 px-2 py-0.5 rounded-full border border-primary-200 shrink-0"
              >
                📁 Hotel Pics
              </a>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="grid h-[22px] w-[22px] place-items-center rounded bg-slate-50 text-slate-600"><HotelIcon className="h-3.5 w-3.5" /></span>
              <div>
                <span className="block text-[0.62rem] uppercase font-bold text-slate-400 leading-none mb-0.5">Madina Hotel</span>
                <span className="text-xs font-bold text-ink leading-none">{pkg.hotelMadinah || "-"} <span className="text-[9px] text-slate-400 font-normal">({pkg.hotelMadinahDist || "-"})</span></span>
              </div>
            </div>
            {pkg.hotelMadinahDriveLink && (
              <a
                href={pkg.hotelMadinahDriveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold text-primary-600 hover:text-indigo-700 bg-primary-50 px-2 py-0.5 rounded-full border border-primary-200 shrink-0"
              >
                📁 Hotel Pics
              </a>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="grid h-[22px] w-[22px] place-items-center rounded bg-slate-50 text-slate-600"><PlaneIcon className="h-3.5 w-3.5" /></span>
            <div>
              <span className="block text-[0.62rem] uppercase font-bold text-slate-400 leading-none mb-0.5">Flight Details</span>
              <span className="text-xs font-bold text-ink leading-none">{pkg.flight || "-"}</span>
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-ink/5 pt-3">
          <div>
            <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-ink-faint">
              Starting from
            </span>
            <div
              className="font-display text-[1.4rem] font-extrabold leading-none"
              style={{
                background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {pkg.priceSharing ? pkg.priceSharing.replace(/PKR\s*/i, "") : pkg.price.replace(/PKR\s*/i, "")}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={detailUrl}
              className="btn btn-outline btn-sm px-3 text-xs"
            >
              Details <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={wa(`I'm interested in the ${pkg.name} package.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm px-3"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Inquire
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function IncludeItem({ label, included }: { label: string; included?: boolean }) {
  return (
    <div className={clsx("flex items-center gap-1.5 py-0.5", included ? "text-slate-800" : "text-slate-400 opacity-60 line-through")}>
      {included ? (
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 font-bold text-[9px] border border-emerald-200">✓</span>
      ) : (
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-slate-50 text-slate-400 font-bold text-[9px] border border-slate-200">✕</span>
      )}
      <span className="text-[11px] font-medium leading-none">{label}</span>
    </div>
  );
}

function Meta({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px]"
        style={{ background: "#F3F6FA", color: "#0E69B2" }}
      >
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-[0.7rem] font-semibold uppercase tracking-wide text-ink-faint">
          {label}
        </span>
        <span className="block font-display text-[0.9rem] font-semibold text-ink">{value}</span>
      </span>
    </div>
  );
}
