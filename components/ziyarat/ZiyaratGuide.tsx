"use client";

import { useState } from "react";
import Image from "next/image";
import { ZIYARAT_DATA, ZIYARAT_SERVICES, ZiyaratItem } from "@/lib/ziyarat-data";
import { SparklesIcon, MapPinIcon, SearchIcon } from "@/components/Icons";

export default function ZiyaratGuide() {
  const [activeCategory, setActiveCategory] = useState<"makkah" | "madinah" | "taif" | "badar">("madinah");
  const [viewMode, setViewMode] = useState<"route" | "grid">("route");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedZiyarat, setSelectedZiyarat] = useState<ZiyaratItem | null>(null);

  const currentRegionItems = ZIYARAT_DATA.filter((item) => item.category === activeCategory)
    .sort((a, b) => (a.stepNumber || 0) - (b.stepNumber || 0));

  const filteredItems = currentRegionItems.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.nameUrdu.toLowerCase().includes(q) ||
      item.nameEnglish.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  const getRegionTitle = (cat: typeof activeCategory) => {
    switch (cat) {
      case "makkah":
        return { en: "MAKKAH SIGHTSEEING ROUTE", ur: "مکہ مکرمہ زیارات روٹ" };
      case "madinah":
        return { en: "MADINAH SIGHTSEEING ROUTE", ur: "مدینہ منورہ زیارات روٹ" };
      case "taif":
        return { en: "TAIF MOUNTAIN TOUR ROUTE", ur: "طائف زیارات روٹ" };
      case "badar":
        return { en: "GHAZWA BADAR EXPEDITION ROUTE", ur: "غزوہ بدر زیارات روٹ" };
    }
  };

  const currentInfo = getRegionTitle(activeCategory);

  // Helper for dynamic horizontal line width on desktop snake grid
  const getRowHorizontalLineStyle = (itemCount: number, isEvenRow: boolean) => {
    if (itemCount <= 1) return null; // No horizontal line for single item row

    // 4 column grid positions: 12.5%, 37.5%, 62.5%, 87.5%
    if (isEvenRow) {
      // Left-to-Right: starts at 12.5%, ends at node center
      const rightPercentages = ["87.5%", "62.5%", "37.5%", "12.5%"];
      const rightPos = rightPercentages[itemCount - 1] || "12.5%";
      return { left: "12.5%", right: rightPos };
    } else {
      // Right-to-Left (Snake): starts at rightmost node center, ends at leftmost node center
      const leftPercentages = ["87.5%", "62.5%", "37.5%", "12.5%"];
      const leftPos = leftPercentages[itemCount - 1] || "12.5%";
      return { right: "12.5%", left: leftPos };
    }
  };

  return (
    <section id="ziyarat-guide" className="w-full py-12 sm:py-20 bg-[#070B16] text-white relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-royal-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="grid-lines absolute inset-0 opacity-25 pointer-events-none" />

      <div className="container-x relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-semibold mb-3 shadow-gold">
            <SparklesIcon className="w-4 h-4 text-gold-400" />
            <span>Interactive Sacred Ziyarat Tour Route</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white mb-3">
            زیارات مقدسہ (Step-by-Step Tour Pathway)
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Follow our sequential sightseeing tour route. Each location features real historical landmarks, scholars, and luxury transport.
          </p>
        </div>

        {/* Services Highlights Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {ZIYARAT_SERVICES.map((srv, idx) => (
            <div
              key={idx}
              className="bg-navy-900/90 border border-gold-500/30 rounded-2xl p-5 flex items-center gap-4 hover:border-gold-400 transition-all shadow-xl backdrop-blur-md"
            >
              <div className="text-3xl bg-navy-950 p-3.5 rounded-2xl border border-gold-500/20 text-gold-400 shadow-md">
                {srv.icon}
              </div>
              <div>
                <h3 className="font-bold text-white text-base">{srv.title}</h3>
                <div className="text-xs font-arabic text-gold-300 font-bold mb-1">({srv.titleUrdu})</div>
                <p className="text-xs text-slate-300">{srv.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls Bar: Category Tabs + View Switcher + Search */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 bg-navy-900/90 p-3 rounded-3xl border border-navy-700 backdrop-blur-md">
          {/* Region Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full lg:w-auto">
            {[
              { id: "madinah", label: "Madinah", urdu: "مدینہ منورہ" },
              { id: "makkah", label: "Makkah", urdu: "مکہ مکرمہ" },
              { id: "taif", label: "Taif", urdu: "طائف" },
              { id: "badar", label: "Ghazwa Badar", urdu: "غزوہ بدر" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
                className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  activeCategory === tab.id
                    ? "bg-gold-500 text-navy-950 shadow-gold font-bold scale-105"
                    : "text-slate-300 hover:text-white hover:bg-navy-800"
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-arabic text-xs">({tab.urdu})</span>
              </button>
            ))}
          </div>

          {/* View Switcher & Search */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
            <div className="flex items-center bg-navy-950 p-1 rounded-2xl border border-navy-700">
              <button
                type="button"
                onClick={() => setViewMode("route")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  viewMode === "route" ? "bg-gold-500 text-navy-950" : "text-slate-400 hover:text-white"
                }`}
              >
                🛣️ Roadmap
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  viewMode === "grid" ? "bg-gold-500 text-navy-950" : "text-slate-400 hover:text-white"
                }`}
              >
                🎴 Cards
              </button>
            </div>

            <div className="relative w-44 sm:w-60">
              <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-navy-950 border border-navy-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white focus:border-gold-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* REGION HEADER */}
        <div className="bg-gradient-to-r from-navy-900 via-navy-950 to-navy-900 border-2 border-gold-500/40 rounded-3xl p-6 sm:p-8 mb-12 shadow-2xl text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-bold tracking-widest uppercase mb-2">
            Saudi Arabia Tour Route
          </div>
          <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-wide">
            {currentInfo.en}
          </h3>
          <h4 className="text-xl sm:text-2xl font-arabic text-gold-300 font-bold mt-1">
            {currentInfo.ur}
          </h4>
        </div>

        {/* --- VIEW MODE 1: SNAKE TOUR ROADMAP (NO TRAILING LINES & BYPASS BACKGROUNDS) --- */}
        {viewMode === "route" && (
          <div className="relative py-10 px-4 sm:px-10 bg-navy-950/90 border border-navy-800 rounded-3xl shadow-2xl">
            <div className="text-center text-xs text-slate-300 mb-10 font-semibold flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Tap any circular image to view full details and location map</span>
            </div>

            {/* --- DESKTOP SNAKE ROADMAP --- */}
            <div className="hidden lg:block space-y-24 relative">
              {Array.from({ length: Math.ceil(filteredItems.length / 4) }).map((_, rowIndex) => {
                const rowItems = filteredItems.slice(rowIndex * 4, rowIndex * 4 + 4);
                const isEvenRow = rowIndex % 2 === 0; // Even: Left->Right, Odd: Right->Left
                const isLastRow = rowIndex === Math.ceil(filteredItems.length / 4) - 1;
                const displayItems = isEvenRow ? rowItems : [...rowItems].reverse();
                const lineStyle = getRowHorizontalLineStyle(rowItems.length, isEvenRow);

                return (
                  <div key={rowIndex} className="relative">
                    {/* Row Connecting Line - ONLY drawn between actual items in row (No extra trailing line!) */}
                    {lineStyle && (
                      <div
                        className="absolute top-14 h-1 border-t-2 border-dashed border-gold-500/60 pointer-events-none z-0"
                        style={lineStyle}
                      />
                    )}

                    {/* Curve Connector down to next row */}
                    {!isLastRow && (
                      <div
                        className={`absolute top-14 w-24 border-2 border-dashed border-gold-500/60 pointer-events-none z-0 ${
                          isEvenRow
                            ? "right-[12.5%] rounded-r-3xl border-l-0 border-b-0"
                            : "left-[12.5%] rounded-l-3xl border-r-0 border-b-0"
                        }`}
                        style={{ height: "calc(100% + 6rem)" }}
                      />
                    )}

                    {/* Nodes Grid */}
                    <div className="grid grid-cols-4 gap-8 relative z-10">
                      {displayItems.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setSelectedZiyarat(item)}
                          className="flex flex-col items-center text-center group cursor-pointer"
                        >
                          {/* Circular Real Photo Frame */}
                          <div className="relative mb-4">
                            {/* Step Number Badge */}
                            <span className="absolute -top-2 -right-2 bg-gold-500 text-navy-950 text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center shadow-lg border-2 border-navy-950 z-20">
                              {item.stepNumber}
                            </span>

                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-gold-400 bg-navy-900 group-hover:border-gold-300 shadow-gold group-hover:shadow-glow overflow-hidden relative transition-all duration-300 transform group-hover:scale-110">
                              <Image
                                src={item.imageUrl}
                                alt={item.nameEnglish}
                                fill
                                sizes="112px"
                                className="object-cover rounded-full group-hover:scale-115 transition-transform duration-500"
                              />
                            </div>
                          </div>

                          {/* Urdu Name with background mask to bypass line */}
                          <div className="relative z-10 px-2 py-0.5 bg-[#070B16]">
                            <h4 className="text-xl font-bold font-arabic text-gold-300 group-hover:text-gold-200 transition-colors">
                              {item.nameUrdu}
                            </h4>
                          </div>

                          {/* English Name with background mask */}
                          <div className="relative z-10 px-2 py-0.5 bg-[#070B16] mt-0.5">
                            <h5 className="text-sm font-bold text-white group-hover:text-gold-100">
                              {item.nameEnglish}
                            </h5>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* --- MOBILE / TABLET VERTICAL ROADMAP STREAM --- */}
            <div className="lg:hidden relative py-4 space-y-12">
              {/* Vertical Continuous Center Line */}
              <div className="absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-1 border-l-2 border-dashed border-gold-500/60 pointer-events-none z-0" />

              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedZiyarat(item)}
                  className="flex flex-col items-center text-center relative z-10 group cursor-pointer"
                >
                  <div className="relative mb-3">
                    <span className="absolute -top-2 -right-2 bg-gold-500 text-navy-950 text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-navy-950 z-20">
                      {item.stepNumber}
                    </span>
                    <div className="w-24 h-24 rounded-full border-4 border-gold-400 bg-navy-900 shadow-gold overflow-hidden relative transition-all group-hover:scale-105">
                      <Image
                        src={item.imageUrl}
                        alt={item.nameEnglish}
                        fill
                        sizes="96px"
                        className="object-cover rounded-full"
                      />
                    </div>
                  </div>

                  <div className="relative z-10 px-2 py-0.5 bg-[#070B16]">
                    <h4 className="text-xl font-bold font-arabic text-gold-300">
                      {item.nameUrdu}
                    </h4>
                  </div>
                  <div className="relative z-10 px-2 py-0.5 bg-[#070B16] mt-0.5">
                    <h5 className="text-sm font-bold text-white">
                      {item.nameEnglish}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- VIEW MODE 2: CARD GRID VIEW --- */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((ziyarat) => (
              <div
                key={ziyarat.id}
                onClick={() => setSelectedZiyarat(ziyarat)}
                className="bg-navy-900 border border-navy-700/80 hover:border-gold-500/50 rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 group shadow-xl cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full border-3 border-gold-400 bg-navy-950 overflow-hidden relative shrink-0 shadow-md">
                      <Image
                        src={ziyarat.imageUrl}
                        alt={ziyarat.nameEnglish}
                        fill
                        sizes="64px"
                        className="object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30 mb-1 inline-block">
                        Step {ziyarat.stepNumber || 1}
                      </span>
                      <h3 className="text-xl font-bold font-arabic text-gold-300">
                        {ziyarat.nameUrdu}
                      </h3>
                      <h4 className="text-sm font-bold text-white">
                        {ziyarat.nameEnglish}
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed mb-4">
                    {ziyarat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-navy-800 flex items-center justify-between">
                  {ziyarat.distanceFromHaram && (
                    <span className="text-xs text-slate-300 flex items-center gap-1 font-medium">
                      <MapPinIcon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      {ziyarat.distanceFromHaram}
                    </span>
                  )}
                  <span className="text-xs text-gold-300 font-semibold hover:underline">
                    View Details →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">
            No Ziyarat location found matching &quot;{searchQuery}&quot;.
          </div>
        )}
      </div>

      {/* MODAL DRAWER FOR SELECTED ZIYARAT NODE */}
      {selectedZiyarat && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-navy-900 border-2 border-gold-500/50 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative animate-fadeIn text-slate-100">
            <button
              type="button"
              onClick={() => setSelectedZiyarat(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold w-8 h-8 rounded-full bg-navy-950 flex items-center justify-center border border-navy-700"
            >
              ✕
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-full border-4 border-gold-400 bg-navy-950 overflow-hidden relative shrink-0 shadow-gold">
                <Image
                  src={selectedZiyarat.imageUrl}
                  alt={selectedZiyarat.nameEnglish}
                  fill
                  sizes="80px"
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-500/20 text-gold-300 border border-gold-500/30 mb-1 inline-block">
                  Step {selectedZiyarat.stepNumber || 1}
                </span>
                <h3 className="text-2xl font-bold font-arabic text-gold-300">
                  {selectedZiyarat.nameUrdu}
                </h3>
                <h4 className="text-base font-bold text-white">
                  {selectedZiyarat.nameEnglish}
                </h4>
              </div>
            </div>

            <div className="space-y-3 mb-6 bg-navy-950 p-4 rounded-2xl border border-navy-800 text-xs sm:text-sm">
              <p className="text-slate-200 leading-relaxed">{selectedZiyarat.description}</p>
              {selectedZiyarat.distanceFromHaram && (
                <div className="flex items-center gap-2 text-gold-300 font-semibold pt-2 border-t border-navy-800">
                  <MapPinIcon className="w-4 h-4 text-gold-400" />
                  <span>Distance: {selectedZiyarat.distanceFromHaram}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedZiyarat.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost px-5 py-2.5 text-xs text-gold-300 hover:text-white border border-gold-500/40 rounded-xl font-bold flex items-center gap-2"
              >
                <span>Open Google Maps Directions 🗺️</span>
              </a>

              <button
                type="button"
                onClick={() => setSelectedZiyarat(null)}
                className="px-4 py-2.5 text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
