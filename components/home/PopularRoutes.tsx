import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import MobileCarousel, { CarouselItem } from "@/components/MobileCarousel";
import Placeholder from "@/components/Placeholder";
import { destinations } from "@/lib/content";
import { wa } from "@/lib/site";
import { destinationPhotos } from "@/lib/photos";
import { ArrowRight, PinIcon } from "@/components/Icons";

export default function PopularRoutes() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[560px]">
              <span className="eyebrow mb-[18px] block">Popular Destinations</span>
              <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-ink">
                Where families{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  love to travel
                </span>
              </h2>
            </div>
            <Link href="/tours" className="btn btn-outline">
              Explore all tours
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </Reveal>

        <MobileCarousel gridClassName="sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <CarouselItem key={d.name}>
              <Reveal delay={(i % 3) * 0.08}>
                <a
                  href={wa(`I'm interested in a tour to ${d.name}, ${d.country}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-lg2 shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg2"
                >
                  {destinationPhotos[d.name] ? (
                    <Image
                      src={destinationPhotos[d.name]}
                      alt={d.imageLabel}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
                    />
                  ) : (
                    <Placeholder tone="dark" label={d.imageLabel} />
                  )}

                  {/* dark gradient veil */}
                  <span
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{ background: "linear-gradient(180deg, rgba(6,10,20,0) 35%, rgba(6,10,20,0.55) 70%, rgba(6,10,20,0.88) 100%)" }}
                  />

                  {d.tag ? (
                    <span
                      className="absolute left-3.5 top-3.5 rounded-full px-3 py-1.5 font-display text-[0.72rem] font-semibold text-white shadow-sm2"
                      style={{ background: "linear-gradient(135deg, #37A4D9, #0E69B2)" }}
                    >
                      {d.tag}
                    </span>
                  ) : null}

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <h3 className="text-[1.3rem] font-bold text-white">{d.name}</h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[0.84rem] text-white/70">
                        <PinIcon className="h-[14px] w-[14px]" /> {d.country}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-[0.68rem] font-medium uppercase tracking-wide text-white/60">From</span>
                      <span className="font-display text-[1.05rem] font-extrabold text-white">{d.from}</span>
                    </div>
                  </div>
                </a>
              </Reveal>
            </CarouselItem>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
