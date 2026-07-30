import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { whyUs, stats } from "@/lib/content";

export default function WhyUs() {
  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #060A14 0%, #0A0F1C 50%, #0D1A3A 100%)",
      }}
    >
      {/* Glows */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[520px] w-[520px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(14,105,178,0.30), transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-16 h-[380px] w-[380px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(55,164,217,0.18), transparent 70%)", filter: "blur(70px)" }}
      />

      <div className="container-x on-dark relative z-10">
        <Reveal>
          <SectionHeader
            center
            gold
            eyebrow="Why Choose Buraq e Taiba"
            title={
              <>
                A travel partner you
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #37A4D9, #0E69B2)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  can truly rely on
                </span>
              </>
            }
            lead="Thousands of families across Pakistan trust us with the most important journeys of their lives. Here's why."
            className="text-[#A8BAD8]"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.08}>
              <article className="glass-dark group h-full cursor-default rounded-lg2 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/40 hover:bg-white/[0.09]">
                <span
                  className="mb-5 grid h-[56px] w-[56px] place-items-center rounded-[15px]"
                  style={{
                    background: "linear-gradient(135deg, rgba(55,164,217,0.20), rgba(14,105,178,0.20))",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "#5BB8E4",
                  }}
                >
                  <w.icon className="h-[27px] w-[27px]" />
                </span>
                <h3 className="mb-2 text-[1.16rem] text-white">{w.title}</h3>
                <p className="text-[0.94rem] text-[#A8BAD8]">{w.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Stats row */}
        <Reveal delay={0.15}>
          <div className="mt-16 grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  className="font-display text-[clamp(2.2rem,4vw,3.2rem)] font-extrabold leading-none"
                  style={{
                    background: "linear-gradient(135deg, #37A4D9, #fff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {s.num}
                </div>
                <div className="mt-2 text-[0.92rem] text-[#A8BAD8]">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
