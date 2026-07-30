"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { WhatsAppIcon } from "./Icons";
import { NAV_LINKS, wa } from "@/lib/site";
import { clsx } from "@/lib/clsx";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-[200] transition-all duration-500",
          scrolled
            ? "border-b border-white/10 bg-black/90 py-3 shadow-[0_8px_32px_rgba(0,0,0,.5)] backdrop-blur-xl"
            : "border-b border-white/5 bg-black/70 py-[16px] backdrop-blur-md"
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Brand />

          <nav className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  "group relative whitespace-nowrap rounded-full px-3 py-2 font-display text-[0.9rem] font-medium transition-colors duration-200 cursor-pointer",
                  isActive(l.href) ? "text-white" : "text-[#C8D8F0] hover:text-white"
                )}
              >
                {l.label}
                {/* animated underline */}
                <span
                  className={clsx(
                    "pointer-events-none absolute inset-x-3 -bottom-0.5 h-[2px] origin-center rounded-full transition-transform duration-300",
                    isActive(l.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                  style={{ background: "linear-gradient(90deg,#37A4D9,#0E69B2)" }}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={wa("Assalam-o-Alaikum, I'd like a travel quote.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="btn btn-wa btn-sm hidden sm:inline-flex xl:hidden"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={wa("Assalam-o-Alaikum, I'd like a travel quote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm hidden xl:inline-flex"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              Get a Quote
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="grid h-[46px] w-[46px] cursor-pointer place-items-center rounded-xl border border-white/15 bg-white/[0.08] lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className={clsx("h-0.5 w-5 rounded bg-white transition-transform duration-300", open && "translate-y-[7px] rotate-45")} />
                <span className={clsx("h-0.5 w-5 rounded bg-white transition-opacity duration-300", open && "opacity-0")} />
                <span className={clsx("h-0.5 w-5 rounded bg-white transition-transform duration-300", open && "-translate-y-[7px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={clsx(
          "fixed inset-0 z-[190] flex flex-col justify-center gap-1 px-6 transition-transform duration-500 lg:hidden",
          open ? "translate-y-0" : "-translate-y-full"
        )}
        style={{
          background: "linear-gradient(160deg, #060A14 0%, #0A0F1C 50%, #0D1A3A 100%)",
        }}
      >
        {/* decorative glow */}
        <div
          className="pointer-events-none absolute -right-16 top-10 h-80 w-80 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #37A4D9, transparent 70%)", filter: "blur(60px)" }}
        />
        {NAV_LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={clsx(
              "flex items-center justify-between border-b border-white/10 py-3.5 font-display text-[1.5rem] font-semibold transition-colors",
              isActive(l.href) ? "text-sky-300" : "text-white hover:text-sky-300"
            )}
          >
            {l.label}
            {isActive(l.href) ? (
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "linear-gradient(90deg,#37A4D9,#0E69B2)" }} />
            ) : null}
          </Link>
        ))}
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/contact" className="btn btn-primary btn-lg">
            Get a Free Quote
          </Link>
          <a
            href={wa("Assalam-o-Alaikum, I'd like a travel quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-lg"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
