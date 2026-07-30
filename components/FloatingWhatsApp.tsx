"use client";

import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={wa("Assalam-o-Alaikum, I'd like to inquire about a package.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-[300] flex h-[60px] items-center overflow-hidden rounded-full text-white shadow-wa transition-transform duration-300 hover:-translate-y-1"
      style={{ background: "linear-gradient(135deg,#1faf5a,#0e7a6b)" }}
    >
      {/* pulse ring */}
      <span className="pointer-events-none absolute inset-0 animate-waPulse rounded-full border-2 border-wa/50" />
      <span className="flex h-[60px] w-[60px] flex-none items-center justify-center">
        <WhatsAppIcon className="h-[30px] w-[30px]" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-display font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[200px] group-hover:pr-6 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
