import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import MobileCarousel, { CarouselItem } from "@/components/MobileCarousel";
import Placeholder from "@/components/Placeholder";
import { hotels } from "@/lib/content";
import { wa } from "@/lib/site";
import { hotelPhotos } from "@/lib/photos";
import { StarIcon, PinIcon, ArrowRight, WhatsAppIcon } from "@/components/Icons";

export default function PremiumHotels() {
  // First row: 3 Makkah hotels · second row: 3 Madinah hotels
  const featured = [
    ...hotels.filter((h) => h.city === "Makkah").slice(0, 3),
    ...hotels.filter((h) => h.city === "Madinah").slice(0, 3),
  ];

  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[560px]">
              <span className="eyebrow eyebrow-gold mb-[18px] block">Stay Close to the Haramain</span>
              <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-ink">
                Premium hotels in{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Makkah & Madinah
                </span>
              </h2>
            </div>
            <Link href="/hotels" className="btn btn-outline">
              View all hotels
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </Reveal>

        <MobileCarousel gridClassName="sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((h, i) => (
            <CarouselItem key={h.name}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-lg2 border border-ink/[0.07] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/15 hover:shadow-lg2">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-[600ms] ease-out group-hover:scale-110">
                    {hotelPhotos[h.name] ? (
                      <Image
                        src={hotelPhotos[h.name]}
                        alt={h.imageLabel}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <Placeholder tone="dark" label={h.imageLabel} />
                    )}
                  </div>
                  {h.tag ? (
                    <span
                      className={
                        "absolute left-3.5 top-3.5 rounded-full px-3 py-1.5 font-display text-[0.74rem] font-semibold shadow-sm2 backdrop-blur " +
                        (h.tagGold ? "text-[#1a1408]" : "glass-light text-ink")
                      }
                      style={h.tagGold ? { background: "linear-gradient(135deg,#DFC45A,#D4AF37)" } : undefined}
                    >
                      {h.tag}
                    </span>
                  ) : null}
                  <span className="glass-light absolute right-3.5 top-3.5 rounded-full px-2.5 py-1 font-display text-[0.74rem] font-semibold text-primary-500">
                    {h.city}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-2.5 flex gap-0.5" style={{ color: "#D4AF37" }}>
                    {Array.from({ length: h.stars }).map((_, idx) => (
                      <StarIcon key={idx} className="h-[15px] w-[15px]" />
                    ))}
                  </div>
                  <h3 className="mb-1.5 text-[1.18rem] text-ink">{h.name}</h3>
                  <p className="mb-5 flex items-center gap-1.5 text-[0.86rem] text-ink-faint">
                    <PinIcon className="h-[15px] w-[15px]" /> {h.distance}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/8 pt-4">
                    <span className="text-[0.82rem] font-semibold text-ink-soft">Contact for best rate</span>
                    <a
                      href={wa(`I'd like room rates for ${h.name} (${h.city}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-wa btn-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
            </CarouselItem>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
