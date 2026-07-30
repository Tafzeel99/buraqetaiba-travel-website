"use client";

/**
 * Airline partner logos served locally from public/images/airlines/.
 * Drop-in replacements: keep the same filenames to swap a logo.
 */
const airlines = [
  { name: "Emirates", src: "/images/airlines/emirates.webp" },
  { name: "Qatar Airways", src: "/images/airlines/qatar.webp" },
  { name: "Turkish Airlines", src: "/images/airlines/turkish.png" },
  { name: "Saudia", src: "/images/airlines/saudia.jpg" },
  { name: "Etihad Airways", src: "/images/airlines/etihad.png" },
  { name: "Pakistan International Airlines", src: "/images/airlines/pia.png" },
  { name: "Gulf Air", src: "/images/airlines/gulf-air.png" },
  { name: "flyadeal", src: "/images/airlines/flyadeal.png" },
  { name: "flynas", src: "/images/airlines/flynas.png" },
  { name: "AirSial", src: "/images/airlines/airsial.png" },
  { name: "airblue", src: "/images/airlines/airblue.png" },
  { name: "Fly Jinnah", src: "/images/airlines/flyjinnah.jpg" },
  { name: "Batik Air", src: "/images/airlines/batik-air.png" },
];

/* Duplicate for a seamless infinite loop */
const track = [...airlines, ...airlines];

export default function AirlinePartners() {
  return (
    <section className="overflow-hidden bg-white py-12" style={{ borderBottom: "1px solid #F0F0F0" }}>
      {/* Heading */}
      <div className="container-x mb-10 text-center">
        <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold text-ink">
          Our Trusted Airline Partners
        </h2>
        <div
          className="mx-auto mt-3 h-1 w-16 rounded-full"
          style={{ background: "linear-gradient(90deg, #37A4D9, #0E69B2, #1F2A86)" }}
        />
      </div>

      {/* Marquee */}
      <div
        className="relative"
        style={{
          maskImage: "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <div
          className="flex w-max items-center gap-6 px-6"
          style={{ animation: "marquee 50s linear infinite" }}
        >
          {track.map((airline, idx) => (
            <div
              key={idx}
              className="flex h-[96px] w-[170px] flex-none items-center justify-center px-6"
              title={airline.name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={airline.src}
                alt={airline.name}
                className="max-h-[60px] max-w-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
