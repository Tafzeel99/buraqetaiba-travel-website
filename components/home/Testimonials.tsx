"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/content";
import { StarIcon, ChevronLeft, ChevronRight } from "@/components/Icons";
import { clsx } from "@/lib/clsx";

function usePerView() {
  const [pv, setPv] = useState(1);
  useEffect(() => {
    const calc = () => setPv(window.innerWidth >= 1080 ? 3 : window.innerWidth >= 780 ? 2 : 1);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  return pv;
}

export default function Testimonials() {
  const perView = usePerView();
  const maxIndex = Math.max(0, testimonials.length - perView);
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  useEffect(() => {
    timer.current = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 5500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [maxIndex]);

  const pause = () => timer.current && clearInterval(timer.current);

  const navBtn =
    "grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-sm2 transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent hover:text-white";

  return (
    <section id="reviews" className="section-pad bg-white">
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[560px]">
            <span className="eyebrow mb-[18px] block">Customer Reviews</span>
            <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-ink">
              Loved by families
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                across Pakistan
              </span>
            </h2>
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous review"
              className={navBtn}
              style={{}}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "linear-gradient(135deg, #0E69B2, #1F2A86)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "";
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
              aria-label="Next review"
              className={navBtn}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "linear-gradient(135deg, #0E69B2, #1F2A86)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "";
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" onMouseEnter={pause}>
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(.6,0,.2,1)]"
            style={{ transform: `translateX(-${index * (100 / perView)}%)` }}
          >
            {testimonials.map((t) => (
              <div key={t.name} className="w-full flex-none p-1.5 md:w-1/2 lg:w-1/3">
                <div className="flex h-full flex-col rounded-lg2 border border-ink/8 bg-white p-7 shadow-sm2 transition-shadow duration-300 hover:shadow-md2">
                  <div
                    className="mb-1.5 font-display text-5xl leading-[0.6]"
                    style={{ color: "#E8EEF8" }}
                  >
                    &ldquo;
                  </div>
                  <div className="mb-4 flex gap-0.5" style={{ color: "#D4AF37" }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="h-[17px] w-[17px]" />
                    ))}
                  </div>
                  <p className="flex-1 text-[1.02rem] leading-relaxed text-ink">{t.quote}</p>
                  <div className="mt-5 flex items-center gap-3.5 border-t border-ink/8 pt-5">
                    <span
                      className="grid h-12 w-12 flex-none place-items-center rounded-full font-display text-base font-bold text-white"
                      style={{ background: "linear-gradient(135deg, #37A4D9, #0E69B2, #1F2A86)" }}
                    >
                      {t.name.charAt(0)}
                    </span>
                    <span className="leading-tight">
                      <span className="block font-display text-[0.98rem] font-bold text-ink">{t.name}</span>
                      <span className="text-[0.82rem] text-ink-faint">{t.role}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2.5">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to review ${i + 1}`}
              className={clsx(
                "h-2.5 cursor-pointer rounded-full transition-all duration-300",
                i === index ? "w-[30px]" : "w-2.5 bg-ink/12"
              )}
              style={i === index ? { background: "linear-gradient(90deg, #37A4D9, #0E69B2)" } : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
