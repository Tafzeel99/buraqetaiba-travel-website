"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { wa } from "@/lib/site";
import { heroPhotos } from "@/lib/photos";
import { ShieldIcon, UsersIcon, StarIcon, WhatsAppIcon, ArrowRight } from "@/components/Icons";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.2, 0.65, 0.3, 1] } },
};

const chips = [
  { icon: ShieldIcon, num: "12+", label: "Years of trust" },
  { icon: UsersIcon, num: "15,000+", label: "Happy pilgrims" },
  { icon: StarIcon, num: "4.9/5", label: "Google rating" },
];

export default function Hero() {
  const [slide, setSlide] = useState(0);

  // auto-rotate the background every 6 seconds
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroPhotos.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background slideshow — stacked images, crossfade + slow zoom */}
      <div className="absolute inset-0 z-0">
        {heroPhotos.map((p, i) => (
          <div
            key={p.src}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === slide ? 1 : 0 }}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              style={{ objectPosition: p.pos }}
              className={`object-cover transition-transform duration-[8000ms] ease-linear ${
                i === slide ? "scale-110" : "scale-100"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Brand gradient veil */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(105deg, rgba(6,10,20,.97) 0%, rgba(10,15,28,.88) 40%, rgba(8,30,55,.55) 75%, rgba(10,40,70,.38) 100%), linear-gradient(180deg, rgba(6,10,20,.68) 0%, rgba(6,10,20,.22) 28%, rgba(6,10,20,.94) 100%)",
        }}
      />

      {/* Decorative glows */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 z-0 h-[560px] w-[560px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(55,164,217,0.22), transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-[30%] z-0 h-[400px] w-[400px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(14,105,178,0.18), transparent 70%)", filter: "blur(70px)" }}
      />

      <div className="grid-lines absolute inset-0 z-0 opacity-40" />

      <div className="container-x relative z-[3] pb-16 pt-[120px]">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Arabic calligraphy */}
          <motion.p
            variants={item}
            className="mb-4 font-arabic text-[1.6rem] leading-relaxed"
            style={{ color: "#D4AF37" }}
          >
            لَبَّيْكَ اللّٰهُمَّ لَبَّيْك
          </motion.p>

          {/* Eyebrow */}
          <motion.span variants={item} className="eyebrow eyebrow-gold mb-5 block">
            Karachi&rsquo;s Trusted Travel Partner
          </motion.span>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="max-w-[16ch] text-[clamp(2.5rem,5.8vw,4.4rem)] font-extrabold leading-[1.06] tracking-tight text-white"
          >
            Your Sacred Journey,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #37A4D9, #0E69B2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Beautifully Arranged.
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={item}
            className="mt-5 max-w-[48ch] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.7] text-[#B8CCEC]"
          >
            Premium Umrah packages, worldwide visas and curated international tours — handled
            end to end by people who treat your trip like their own.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3.5">
            <a
              href={wa("Assalam-o-Alaikum, I'd like Umrah package details.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-lg"
            >
              <WhatsAppIcon className="h-[19px] w-[19px]" />
              Chat on WhatsApp
            </a>
            <a href="/contact" className="btn btn-ghost btn-lg">
              Get a Free Quote
              <ArrowRight className="h-[18px] w-[18px]" />
            </a>
          </motion.div>

          {/* Trust chips */}
          <motion.div variants={item} className="mt-12 flex flex-wrap gap-3">
            {chips.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-3 rounded-xl px-[18px] py-3.5"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <span
                  className="grid h-[38px] w-[38px] flex-none place-items-center rounded-[11px]"
                  style={{ background: "rgba(55,164,217,0.18)", color: "#5BB8E4" }}
                >
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-[1.35rem] font-extrabold text-white">{c.num}</span>
                  <span className="text-[0.78rem] text-[#8FAECE]">{c.label}</span>
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
