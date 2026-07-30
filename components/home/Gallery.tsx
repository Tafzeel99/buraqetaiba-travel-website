import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import Placeholder from "@/components/Placeholder";
import { gallery } from "@/lib/content";
import { clsx } from "@/lib/clsx";

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-surface">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            center
            eyebrow="Travel Gallery"
            title={
              <>
                Moments from journeys
                <br />
                we&rsquo;ve arranged
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3.5 sm:auto-rows-[200px] md:grid-cols-4">
            {gallery.map((g) => (
              <div
                key={g.label}
                className={clsx(
                  "group relative overflow-hidden rounded shadow-sm2",
                  g.span && "sm:col-span-2",
                  g.row && "sm:row-span-2"
                )}
              >
                <Placeholder tone="dark" label={g.label} />
                <span className="pointer-events-none absolute inset-0 bg-brand-900/0 transition-colors duration-300 group-hover:bg-brand-900/15" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-brand-900/80 to-transparent p-4 font-display text-[0.92rem] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {g.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
