import Link from "next/link";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import MobileCarousel, { CarouselItem } from "@/components/MobileCarousel";
import { getPackages } from "@/lib/db";
import { ArrowRight } from "@/components/Icons";

export default async function FeaturedPackages() {
  const packages = await getPackages();
  const displayPackages = packages.slice(0, 3);
  return (
    <section className="section-pad bg-surface">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[560px]">
              <span className="eyebrow eyebrow-gold mb-[18px] block">Featured Umrah Packages</span>
              <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-ink">
                Hand-picked packages,{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  honest prices
                </span>
              </h2>
            </div>
            <Link href="/umrah" className="btn btn-outline">
              View all packages
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </Reveal>

        <MobileCarousel gridClassName="sm:grid-cols-2 lg:grid-cols-3">
          {displayPackages.map((p, i) => (
            <CarouselItem key={p.id || p.name}>
              <Reveal delay={i * 0.08} className="h-full">
                <PackageCard pkg={p} />
              </Reveal>
            </CarouselItem>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
