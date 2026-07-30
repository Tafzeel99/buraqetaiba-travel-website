import Reveal from "@/components/Reveal";
import { benefits } from "@/lib/content";

export default function TrustBenefits() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <span className="eyebrow mb-[18px] inline-flex">Why Travellers Trust Us</span>
            <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-ink">
              Booked with confidence,
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                every single time
              </span>
            </h2>
          </div>
        </Reveal>

        {/* Benefit cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 4) * 0.08}>
              <article className="group h-full rounded-lg2 border border-ink/8 bg-white p-7 shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md2">
                <span className="mb-5 grid h-[54px] w-[54px] place-items-center rounded-2xl border border-ink/8 bg-surface text-primary-500 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-sky-400 group-hover:to-indigo-700 group-hover:text-white group-hover:border-transparent">
                  <b.icon className="h-7 w-7" />
                </span>
                <h3 className="mb-2 text-[1.12rem] text-ink">{b.title}</h3>
                <p className="text-[0.94rem] text-ink-soft">{b.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
