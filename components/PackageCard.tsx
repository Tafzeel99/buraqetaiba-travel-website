import Image from "next/image";
import Placeholder from "./Placeholder";
import { wa } from "@/lib/site";
import {
  StarIcon,
  HeartIcon,
  PinIcon,
  CalendarIcon,
  PlaneIcon,
  HotelIcon,
  BusIcon,
  WhatsAppIcon,
} from "./Icons";
import { clsx } from "@/lib/clsx";
import type { Pkg } from "@/lib/content";
import { umrahPhotos } from "@/lib/photos";

export default function PackageCard({ pkg }: { pkg: Pkg }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg2 border border-ink/[0.07] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/15 hover:shadow-lg2">
      <div className="relative aspect-[16/11] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[600ms] ease-out group-hover:scale-110">
          {umrahPhotos[pkg.name] ? (
            <Image
              src={umrahPhotos[pkg.name]}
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

        {/* Wishlist */}
        <span className="glass-light absolute right-3.5 top-3.5 grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-full text-primary-500 transition-colors duration-200 hover:text-primary-600">
          <HeartIcon className="h-[18px] w-[18px]" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Stars — gold for Umrah packages */}
        <div className="mb-3.5 flex gap-0.5" style={{ color: "#D4AF37" }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} className="h-[15px] w-[15px]" />
          ))}
        </div>

        <h3 className="mb-1 text-[1.22rem] text-ink">{pkg.name}</h3>
        <p className="mb-4 flex items-center gap-1.5 text-[0.85rem] text-ink-faint">
          <PinIcon className="h-[15px] w-[15px]" /> {pkg.location}
        </p>

        <div className="mb-[18px] grid grid-cols-2 gap-3 border-y border-ink/8 py-4">
          <Meta icon={<CalendarIcon className="h-[17px] w-[17px]" />} label="Duration" value={pkg.nights} />
          <Meta icon={<PlaneIcon className="h-[17px] w-[17px]" />} label="Flight" value={pkg.flight} />
          <Meta icon={<HotelIcon className="h-[17px] w-[17px]" />} label="Hotel" value={pkg.hotel} />
          <Meta icon={<BusIcon className="h-[17px] w-[17px]" />} label={pkg.extra.label} value={pkg.extra.value} />
        </div>

        <div className="mt-auto flex items-end justify-between gap-3.5">
          <div>
            <span className="text-[0.72rem] font-semibold uppercase tracking-wider text-ink-faint">
              From / person
            </span>
            <div
              className="font-display text-[1.7rem] font-extrabold leading-none"
              style={{
                background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {pkg.price}
            </div>
          </div>
          <a
            href={wa(`I'm interested in the ${pkg.name} package.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Inquire
          </a>
        </div>
      </div>
    </article>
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
