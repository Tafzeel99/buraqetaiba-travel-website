import Link from "next/link";
import Brand from "./Brand";
import { SITE, wa } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

const serviceLinks = [
  { label: "Umrah Packages", href: "/umrah" },
  { label: "Hotels in Makkah & Madinah", href: "/hotels" },
  { label: "Visa Services", href: "/visa" },
  { label: "International Tours", href: "/tours" },
  { label: "Travel Insurance", href: "/travel-insurance" },
];
const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden pb-8 pt-[72px] text-[#A8BAD8]"
      style={{
        background: "linear-gradient(180deg, #060A14 0%, #0A0F1C 60%, #0D1526 100%)",
      }}
    >
      {/* decorative glows */}
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-[500px] w-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #0E69B2, transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #37A4D9, transparent 70%)", filter: "blur(80px)" }}
      />

      <div className="container-x relative z-10">
        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Brand />
            <p className="my-5 max-w-[34ch] text-[0.92rem] leading-relaxed">
              Karachi&rsquo;s trusted partner for premium Umrah, worldwide visas and curated international tours.
            </p>
            <div className="flex gap-2.5">
              {[
                { href: SITE.social.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: SITE.social.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: wa(), label: "WhatsApp", Icon: WhatsAppIcon, external: true },
              ].map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-[#C5D0EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/40 hover:text-sky-300"
                >
                  <Icon className="h-[19px] w-[19px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-display text-base text-white">Services</h4>
            <div className="flex flex-col gap-3">
              {serviceLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-[0.94rem] text-[#9FB0D6] transition-colors duration-200 hover:text-sky-300"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-display text-base text-white">Company</h4>
            <div className="flex flex-col gap-3">
              {companyLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-[0.94rem] text-[#9FB0D6] transition-colors duration-200 hover:text-sky-300"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-display text-base text-white">Get in touch</h4>
            <div className="flex flex-col gap-3 text-[0.94rem]">
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9FB0D6] transition-colors duration-200 hover:text-sky-300"
              >
                {SITE.whatsappDisplay}
              </a>
              <a
                href={`tel:${SITE.phoneHref}`}
                className="text-[#9FB0D6] transition-colors duration-200 hover:text-sky-300"
              >
                {SITE.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="text-[#9FB0D6] transition-colors duration-200 hover:text-sky-300"
              >
                {SITE.email}
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9FB0D6] transition-colors duration-200 hover:text-sky-300"
              >
                {SITE.address}
              </a>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left text-[0.86rem] text-[#9FB0D6]">
          <span>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</span>
          <span>
            Developed by{" "}
            <a
              href="https://aevoxtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C5D0EC] hover:text-sky-300 font-medium transition-colors"
            >
              aevoxtech
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
