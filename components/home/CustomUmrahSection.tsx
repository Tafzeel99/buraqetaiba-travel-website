import Reveal from "@/components/Reveal";
import CustomUmrahBuilder from "@/components/CustomUmrahBuilder";
import { CheckIcon } from "@/components/Icons";

const points = [
  { t: "You choose, we arrange", s: "Pick your city, hotel tier and dates — we handle visa, flights, transport and ziyarat." },
  { t: "Pay your way", s: "Transparent all-inclusive pricing with easy installment plans for families." },
  { t: "One advisor, start to finish", s: "A dedicated person on WhatsApp from your first question to your safe return." },
];

export default function CustomUmrahSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <div>
            <span className="eyebrow eyebrow-gold mb-[18px] block">Tailored to You</span>
            <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.08] text-ink">
              Can&rsquo;t find the perfect package?{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #0E69B2, #1F2A86)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Build your own.
              </span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.05rem] leading-relaxed text-ink-soft">
              Tell us what your family needs and we&rsquo;ll craft a custom Umrah around your budget,
              dates and comfort — no compromises.
            </p>

            <ul className="mt-7 flex flex-col gap-4">
              {points.map((p) => (
                <li key={p.t} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-[26px] w-[26px] flex-none place-items-center rounded-lg bg-primary-500/10 text-primary-500">
                    <CheckIcon className="h-[15px] w-[15px]" />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-display font-semibold text-ink">{p.t}</span>
                    <span className="text-[0.92rem] text-ink-soft">{p.s}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <CustomUmrahBuilder />
        </Reveal>
      </div>
    </section>
  );
}
