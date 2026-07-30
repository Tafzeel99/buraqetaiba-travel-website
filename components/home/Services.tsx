import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";
import { ArrowRight } from "@/components/Icons";

export default function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            center
            eyebrow="What We Do"
            title={
              <>
                Everything for your journey,
                <br />
                under{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  one trusted roof
                </span>
              </>
            }
            lead="Six core services, one dedicated team. Whatever your travel need, we handle the details so you can focus on the experience."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <Link
                href={s.href}
                className="group relative block h-full overflow-hidden rounded-lg2 border border-ink/8 bg-white p-7 shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-md2 cursor-pointer"
              >
                {/* top accent bar */}
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: "linear-gradient(90deg, #37A4D9, #0E69B2, #1F2A86)" }}
                />
                {/* icon */}
                <span className="mb-5 grid h-[60px] w-[60px] place-items-center rounded-2xl border border-ink/8 bg-surface text-primary-500 transition-all duration-300 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-sky-400 group-hover:to-indigo-700 group-hover:text-white group-hover:shadow-glow group-hover:border-transparent">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mb-2 text-[1.3rem] text-ink">{s.title}</h3>
                <p className="text-[0.96rem] text-ink-soft">{s.desc}</p>
                <span className="mt-[18px] inline-flex items-center gap-1.5 font-display text-[0.9rem] font-semibold text-primary-500">
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
