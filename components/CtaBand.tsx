import { SITE, wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function CtaBand({
  title = "Let's plan your next journey today",
  text = "Get a free, no-obligation quote in minutes. Our advisors are standing by on WhatsApp.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl2 p-10 shadow-lg2 sm:p-14 lg:p-[72px]"
      style={{ background: "linear-gradient(130deg,#0E69B2 0%,#1F2A86 60%,#0D1526 100%)" }}
    >
      <div className="grid-lines absolute inset-0 opacity-60" />
      <div className="relative z-[2] flex flex-wrap items-center justify-between gap-9">
        <div>
          <span className="eyebrow eyebrow-gold mb-4">Ready when you are</span>
          <h2 className="max-w-[18ch] text-[clamp(2rem,3.7vw,3rem)] font-bold leading-[1.06] text-white">
            {title}
          </h2>
          <p className="mt-3 max-w-[48ch] text-[#C5D0EC]">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <WhatsAppIcon className="h-[19px] w-[19px]" />
            Chat on WhatsApp
          </a>
          <a href={`tel:${SITE.phoneHref}`} className="btn btn-gold btn-lg">
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
