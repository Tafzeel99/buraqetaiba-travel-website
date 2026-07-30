import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ChevronRight } from "./Icons";

export default function PageHero({
  crumb,
  title,
  subtitle,
  arabic,
  image,
  imageAlt,
}: {
  crumb: string;
  title: ReactNode;
  subtitle?: ReactNode;
  arabic?: string;
  /** Optional banner image. When set, the image is shown framed and the text title is hidden (the banner carries its own headline). */
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{ background: "linear-gradient(160deg, #060A14 0%, #0A0F1C 55%, #0D1A3A 100%)" }}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-[460px] w-[460px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(55,164,217,0.22), transparent 70%)", filter: "blur(70px)" }}
      />
      <div className="grid-lines absolute inset-0 opacity-40" />

      {/* ── Image banner variant ─────────────────────────────────────────── */}
      {image ? (
        <div className="container-x relative z-10 pb-12 pt-[104px] sm:pt-[120px]">
          {/* breadcrumb */}
          <nav className="mb-5 flex items-center gap-2 font-display text-[0.86rem] font-medium" style={{ color: "#37A4D9" }}>
            <Link href="/" className="transition hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-white/80">{crumb}</span>
          </nav>

          {/* framed banner */}
          <div className="relative w-full overflow-hidden rounded-xl2 shadow-lg2 ring-1 ring-white/10" style={{ aspectRatio: "2000 / 760" }}>
            <Image
              src={image}
              alt={imageAlt || crumb}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          {/* visually-hidden heading for SEO/accessibility */}
          <h1 className="sr-only">{title}</h1>

          {subtitle ? (
            <p className="mx-auto mt-7 max-w-[60ch] text-center text-[1.05rem] leading-relaxed text-[#B8CCEC]">
              {subtitle}
            </p>
          ) : null}
        </div>
      ) : (
        /* ── Text variant (original) ────────────────────────────────────── */
        <div className="container-x relative z-10 pb-[90px] pt-[170px]">
          <nav className="mb-[18px] flex items-center gap-2 font-display text-[0.86rem] font-medium" style={{ color: "#37A4D9" }}>
            <Link href="/" className="transition hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-white/80">{crumb}</span>
          </nav>
          {arabic ? (
            <p className="mb-3 font-arabic text-[1.3rem]" style={{ color: "#D4AF37" }}>{arabic}</p>
          ) : null}
          <h1 className="max-w-[18ch] text-[clamp(2.3rem,5vw,3.6rem)] font-extrabold text-white">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-4 max-w-[54ch] text-[1.1rem] text-[#C5D0EC]">{subtitle}</p>
          ) : null}
        </div>
      )}
    </section>
  );
}
