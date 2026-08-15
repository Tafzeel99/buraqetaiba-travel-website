"use client";

import { useState } from "react";
import { wa } from "@/lib/site";
import { submitInquiryAction } from "@/app/actions";
import { clsx } from "@/lib/clsx";
import { WhatsAppIcon, KaabaIcon } from "@/components/Icons";

const cities = ["Karachi", "Lahore", "Islamabad", "Faisalabad", "Multan", "Peshawar", "Quetta"];
const hotelTiers = ["Economy", "3 Star", "4 Star", "5 Star"];
const durations = ["7 Nights", "10 Nights", "14 Nights", "19 Nights", "Custom"];

export default function CustomUmrahBuilder() {
  const [city, setCity] = useState("Karachi");
  const [tier, setTier] = useState(hotelTiers[1]); // Default to "3 Star"
  const [duration, setDuration] = useState(durations[2]);
  const [travellers, setTravellers] = useState(2);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleGetQuote = async () => {
    const message = [
      "Assalam-o-Alaikum! I'd like a custom Umrah quote.",
      "",
      ...(name ? [`Name: ${name}`] : []),
      ...(phone ? [`Phone: ${phone}`] : []),
      `Departure city: ${city}`,
      `Hotel category: ${tier}`,
      `Duration: ${duration}`,
      `Travellers: ${travellers}`,
      ...(date ? [`Preferred month: ${date}`] : []),
    ].join("\n");

    // Automatically log custom Umrah builder inquiry to database
    await submitInquiryAction({
      name: name || "Custom Builder Visitor",
      phone: phone || "WhatsApp Direct",
      type: "custom_umrah",
      details: `City: ${city} | Tier: ${tier} | Duration: ${duration} | Travellers: ${travellers} | Month: ${date}`,
    });

    window.open(wa(message), "_blank", "noopener");
  };

  const selectCls =
    "w-full appearance-none rounded-sm2 border-[1.5px] border-white/15 bg-white/[0.06] px-4 py-3.5 font-body text-[0.96rem] text-white outline-none transition focus:border-sky-400 focus:bg-white/[0.10] [&>option]:text-ink";
  const labelCls = "mb-2 block font-display text-[0.82rem] font-semibold text-white/70";

  return (
    <div
      className="relative overflow-hidden rounded-xl2 p-7 shadow-lg2 sm:p-9 lg:p-11"
      style={{ background: "linear-gradient(150deg, #0A0F1C 0%, #111D35 50%, #1F2A86 130%)" }}
    >
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(55,164,217,0.25), transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="relative z-10">
        <div className="mb-7 flex items-center gap-3.5">
          <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg,#37A4D9,#1F2A86)" }}>
            <KaabaIcon className="h-7 w-7" />
          </span>
          <div>
            <span className="eyebrow eyebrow-gold mb-1 block">Make Your Own Umrah</span>
            <h3 className="text-[1.4rem] font-bold text-white">Build a package that fits you</h3>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="cub-city">Departure City</label>
            <select id="cub-city" className={selectCls} value={city} onChange={(e) => setCity(e.target.value)}>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="cub-tier">Hotel Category</label>
            <select id="cub-tier" className={selectCls} value={tier} onChange={(e) => setTier(e.target.value)}>
              {hotelTiers.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="cub-dur">Duration</label>
            <select id="cub-dur" className={selectCls} value={duration} onChange={(e) => setDuration(e.target.value)}>
              {durations.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="cub-month">Preferred Month</label>
            <input
              id="cub-month"
              type="month"
              className={selectCls}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Your Name (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Ali Ahmed"
              className={selectCls}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>WhatsApp Number (Optional)</label>
            <input
              type="tel"
              placeholder="e.g. 0331 1234567"
              className={selectCls}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        {/* Travellers stepper */}
        <div className="mt-4">
          <span className={labelCls}>Travellers</span>
          <div className="inline-flex items-center gap-1 rounded-sm2 border-[1.5px] border-white/15 bg-white/[0.06] p-1.5">
            <button
              type="button"
              aria-label="Decrease travellers"
              onClick={() => setTravellers((v) => Math.max(1, v - 1))}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[10px] font-display text-xl font-bold text-white transition hover:bg-white/10"
            >
              −
            </button>
            <span className="w-10 text-center font-display text-lg font-bold text-white">{travellers}</span>
            <button
              type="button"
              aria-label="Increase travellers"
              onClick={() => setTravellers((v) => Math.min(40, v + 1))}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-[10px] font-display text-xl font-bold text-white transition hover:bg-white/10"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGetQuote}
          className={clsx("btn btn-wa btn-lg mt-7 w-full cursor-pointer flex items-center justify-center gap-2")}
        >
          <WhatsAppIcon className="h-5 w-5" />
          Get My Custom Quote
        </button>
        <p className="mt-3 text-center text-[0.8rem] text-white/50">
          No payment now — we&rsquo;ll send tailored options on WhatsApp within the hour.
        </p>
      </div>
    </div>
  );
}
