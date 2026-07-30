import Reveal from "@/components/Reveal";
import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #060A14 0%, #0A0F1C 55%, #0D1A3A 100%)",
      }}
    >
      {/* Glow */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(14,105,178,0.28), transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 left-10 h-[360px] w-[360px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(55,164,217,0.15), transparent 70%)", filter: "blur(70px)" }}
      />

      <div className="container-x relative z-10">
        <Reveal>
          <div className="on-dark mb-12 max-w-[660px]">
            <span className="eyebrow eyebrow-gold mb-[18px] block">Get in touch</span>
            <h2 className="text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-white">
              Send us an inquiry
            </h2>
          </div>
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <ContactInfo />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
