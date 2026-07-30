import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

export default function Brand({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className ?? ""}`} aria-label={`${SITE.legalName} home`}>
      <span className="relative grid h-[48px] w-[48px] flex-none place-items-center overflow-hidden rounded-[13px] bg-white shadow-glow ring-1 ring-white/20">
        <Image
          src="/images/logo.png"
          alt={`${SITE.legalName} logo`}
          width={48}
          height={48}
          priority
          className="h-[40px] w-[40px] object-contain"
        />
      </span>
      <span className="leading-tight">
        <span
          className="block whitespace-nowrap text-[1.32rem] font-medium uppercase leading-none tracking-[0.04em] text-white"
          style={{
            fontFamily: "var(--font-brand), serif",
            textShadow: "0 1px 2px rgba(0,0,0,0.35), 0 2px 8px rgba(14,105,178,0.35)",
            WebkitTextStroke: "0.3px rgba(255,255,255,0.9)",
          }}
        >
          Buraq e Taiba
        </span>
        <span className="mt-1.5 block whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-sky-300">
          {SITE.tagline} (Pvt) Ltd
        </span>
      </span>
    </Link>
  );
}
