"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Placeholder from "@/components/Placeholder";
import { StarIcon, PinIcon, WhatsAppIcon, SearchIcon, ChevronLeft, ChevronRight } from "@/components/Icons";
import { Hotel } from "@/lib/content";
import { wa } from "@/lib/site";
import { hotelPhotos } from "@/lib/photos";

interface HotelListProps {
  hotels: Hotel[];
}

const ITEMS_PER_PAGE = 9;

export default function HotelList({ hotels }: HotelListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredHotels = useMemo(() => {
    return hotels.filter((h) => {
      const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = selectedCity === "All" || h.city === selectedCity;
      return matchesSearch && matchesCity;
    });
  }, [hotels, searchTerm, selectedCity]);

  const totalPages = Math.ceil(filteredHotels.length / ITEMS_PER_PAGE);
  const paginatedHotels = filteredHotels.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handle page changes
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Optional: scroll to top of list
      window.scrollTo({ top: 400, behavior: "smooth" });
    }
  };

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCity]);

  return (
    <>
      {/* Filters & Search */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-ink-faint">
            <SearchIcon className="h-5 w-5" />
          </div>
          <input
            type="text"
            className="block w-full rounded-md border border-ink/10 bg-white py-2 pl-10 pr-3 text-[0.95rem] text-ink placeholder:text-ink-faint focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 shadow-sm"
            placeholder="Search hotels..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[0.9rem] font-medium text-ink-soft">City:</span>
          <select
            className="rounded-md border border-ink/10 bg-white py-2 pl-3 pr-8 text-[0.95rem] text-ink focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 shadow-sm"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="All">All Cities</option>
            <option value="Makkah">Makkah</option>
            <option value="Madinah">Madinah</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {paginatedHotels.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedHotels.map((h, i) => (
            <Reveal key={h.name} delay={(i % ITEMS_PER_PAGE) * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-ink/[0.07] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-2 hover:border-primary-500/15 hover:shadow-lg2">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-[600ms] ease-out group-hover:scale-110">
                    {hotelPhotos[h.name] ? (
                      <Image
                        src={hotelPhotos[h.name]}
                        alt={h.imageLabel}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <Placeholder tone="dark" label={h.imageLabel} />
                    )}
                  </div>
                  {h.tag ? (
                    <span
                      className={
                        "absolute left-3.5 top-3.5 rounded-full px-3 py-1.5 font-display text-[0.74rem] font-semibold shadow-sm2 backdrop-blur " +
                        (h.tagGold ? "text-[#1a1408]" : "glass-light text-ink")
                      }
                      style={h.tagGold ? { background: "linear-gradient(135deg,#DFC45A,#D4AF37)" } : undefined}
                    >
                      {h.tag}
                    </span>
                  ) : null}
                  <span className="glass-light absolute right-3.5 top-3.5 rounded-full px-2.5 py-1 font-display text-[0.74rem] font-semibold text-primary-500">
                    {h.city}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-2.5 flex gap-0.5" style={{ color: "#D4AF37" }}>
                    {Array.from({ length: h.stars }).map((_, idx) => (
                      <StarIcon key={idx} className="h-[15px] w-[15px]" />
                    ))}
                  </div>
                  <h3 className="mb-1.5 text-[1.18rem] text-ink">{h.name}</h3>
                  {h.distance && (
                    <p className="mb-5 flex items-center gap-1.5 text-[0.86rem] text-ink-faint">
                      <PinIcon className="h-[15px] w-[15px]" /> {h.distance}
                    </p>
                  )}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/8 pt-4">
                    <span className="text-[0.95rem] font-semibold text-ink">{h.price || "Contact for best rate"}</span>
                    <a
                      href={wa(`I'd like room rates for ${h.name} (${h.city}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-wa btn-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-[1.1rem] text-ink-soft">No hotels found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCity("All");
            }}
            className="btn btn-outline mt-4"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex justify-center">
          <nav className="inline-flex items-center gap-1.5">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-ink/10 text-ink hover:bg-surface-focus disabled:opacity-50 disabled:hover:bg-transparent"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`flex h-10 w-10 items-center justify-center rounded-md text-[0.95rem] font-medium transition-colors ${
                    currentPage === page
                      ? "bg-primary-500 text-white"
                      : "text-ink hover:bg-surface-focus"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-ink/10 text-ink hover:bg-surface-focus disabled:opacity-50 disabled:hover:bg-transparent"
              aria-label="Next page"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
