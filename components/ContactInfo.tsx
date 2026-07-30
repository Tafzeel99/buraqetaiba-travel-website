import { SITE, wa } from "@/lib/site";
import { WhatsAppIcon, PhoneIcon, MailIcon, PinIcon } from "./Icons";
import { clsx } from "@/lib/clsx";

const Card = ({
  href,
  icon,
  title,
  value,
  sub,
  wa: isWa,
}: {
  href?: string;
  icon: React.ReactNode;
  title: string;
  value: string;
  sub: string;
  wa?: boolean;
}) => {
  const inner = (
    <>
      <span
        className={clsx(
          "grid h-[50px] w-[50px] flex-none place-items-center rounded-[14px] text-white",
          isWa ? "shadow-wa" : "shadow-glow"
        )}
        style={{
          background: isWa
            ? "linear-gradient(140deg,#2BE36F,#128C7E)"
            : "linear-gradient(140deg,#0E69B2,#1F2A86)",
        }}
      >
        {icon}
      </span>
      <span className="leading-tight">
        <span className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-sky-300">
          {title}
        </span>
        <span className="mt-0.5 block font-display text-[1.06rem] font-semibold text-white">
          {value}
        </span>
        <span className="text-[0.86rem] text-[#A9B7D9]">{sub}</span>
      </span>
    </>
  );
  const cls = "glass-dark flex gap-4 rounded p-[22px]";
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={clsx(cls, "transition hover:bg-white/10")}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
};

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-4">
      <Card
        wa
        href={wa("Assalam-o-Alaikum, I'd like to inquire about a package.")}
        icon={<WhatsAppIcon className="h-6 w-6" />}
        title="WhatsApp"
        value={SITE.whatsappDisplay}
        sub="Fastest response · tap to chat"
      />
      <Card
        href={`tel:${SITE.phoneHref}`}
        icon={<PhoneIcon className="h-6 w-6" />}
        title="Phone"
        value={SITE.phoneDisplay}
        sub={SITE.hours}
      />
      <Card
        href={`mailto:${SITE.email}`}
        icon={<MailIcon className="h-6 w-6" />}
        title="Email"
        value={SITE.email}
        sub="We reply within 24 hours"
      />
      <Card
        icon={<PinIcon className="h-6 w-6" />}
        title="Office"
        value={SITE.legalName}
        sub={SITE.address}
      />
    </div>
  );
}
