import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Buraq e Taiba Travel & Tours, Karachi. WhatsApp, call, email or visit our office for Umrah, visa and tour inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Let's start your journey"
        subtitle="The fastest way to reach us is WhatsApp — but a call, email or the form below all land with a real advisor."
      />

      <section className="section-pad relative overflow-hidden bg-gradient-to-b from-brand-950 via-brand-900 to-brand-850">
        <div className="glow h-[460px] w-[460px] -right-[10%] -top-[10%] bg-[radial-gradient(circle,#2456E6,transparent_70%)] opacity-50" />
        <div className="container-x relative z-10 grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <div>
              <ContactInfo />
              <div className="mt-4 overflow-hidden rounded-lg2 border border-white/10" style={{ aspectRatio: "16 / 9" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1809.1016061501603!2d67.03250376923565!3d24.925146291718562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa8b54415439cc755%3A0x4d68971460b4be65!2sBuraq%20e%20Taiba%20Travel%20%26%20Tours%20(Pvt)Ltd%20GL%23%205754!5e0!3m2!1sen!2s!4v1784499045790!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
