"use client";

// On mobile: horizontal snap-scroll row with left/right arrow buttons.
// On sm+ screens: renders as a normal grid (pass grid classes via gridClassName).
// Wrap each item in <CarouselItem> so it gets the right width on both layouts.

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "./Icons";

export function CarouselItem({ children }: { children: React.ReactNode }) {
  return <div className="w-[86%] flex-none snap-start sm:w-auto">{children}</div>;
}

export default function MobileCarousel({
  children,
  gridClassName = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  children: React.ReactNode;
  gridClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: "smooth" });
  };

  const btnCls =
    "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white/95 text-ink shadow-md2 backdrop-blur transition-transform active:scale-95 sm:hidden";

  return (
    <div className="relative">
      <div
        ref={ref}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 scrollbar-none sm:grid sm:gap-6 sm:overflow-visible sm:pb-0 ${gridClassName}`}
      >
        {children}
      </div>

      {/* mobile-only arrows */}
      <button type="button" aria-label="Scroll left" onClick={() => scroll(-1)} className={`${btnCls} -left-2`}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label="Scroll right" onClick={() => scroll(1)} className={`${btnCls} -right-2`}>
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
