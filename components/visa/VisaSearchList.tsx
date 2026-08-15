"use client";

import { useState } from "react";
import Link from "next/link";
import Flag from "@/components/Flag";
import { SearchIcon, ArrowRight, WhatsAppIcon } from "@/components/Icons";
import { wa } from "@/lib/site";

export type FeaturedVisa = {
  name: string;
  slug: string;
  note: string;
  time: string;
  flag: string;
};

export type OtherVisa = {
  name: string;
  slug: string;
  flag: string;
};

type Props = {
  featuredVisas: FeaturedVisa[];
  otherVisas: OtherVisa[];
};

export default function VisaSearchList({ featuredVisas, otherVisas }: Props) {
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();

  const filteredFeatured = featuredVisas.filter((v) =>
    v.name.toLowerCase().includes(q) || v.note.toLowerCase().includes(q) || v.slug.toLowerCase().includes(q)
  );

  const filteredOther = otherVisas.filter((v) =>
    v.name.toLowerCase().includes(q) || v.slug.toLowerCase().includes(q)
  );

  const hasSearch = q.length > 0;
  const totalFound = filteredFeatured.length + filteredOther.length;

  return (
    <div className="w-full">
      {/* Search Input Bar */}
      <div className="max-w-2xl mx-auto mb-10 relative">
        <div className="relative flex items-center shadow-lg rounded-2xl bg-white border-2 border-primary-500/20 focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-500/10 transition-all">
          <SearchIcon className="w-5 h-5 text-primary-500 absolute left-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Search visa destination (e.g. Saudi, Dubai, UK, Canada, USA)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-12 py-4 text-sm sm:text-base text-ink bg-transparent focus:outline-none placeholder:text-slate-400 font-medium"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-4 text-slate-400 hover:text-ink text-sm font-bold w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center transition"
            >
              ✕
            </button>
          )}
        </div>

        {hasSearch && (
          <div className="text-center mt-3 text-xs font-semibold text-primary-600">
            Found {totalFound} destination{totalFound !== 1 ? "s" : ""} for &quot;{searchQuery}&quot;
          </div>
        )}
      </div>

      {/* FEATURED VISAS SECTION */}
      {filteredFeatured.length > 0 && (
        <div className="mb-14">
          {!hasSearch && (
            <div className="mb-6">
              <h3 className="text-lg font-bold font-display text-ink">Popular Destinations</h3>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFeatured.map((v) => (
              <div
                key={v.name}
                className="group flex h-full flex-col rounded-lg2 border border-ink/10 bg-white p-7 shadow-sm2 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md2 hover:border-primary-500/30"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid h-[54px] w-[54px] place-items-center rounded-[14px] border border-ink/10 bg-gradient-to-br from-surface-2 to-white shadow-sm">
                    <Flag flag={v.flag} className="text-[1.9rem] shadow-sm" />
                  </span>
                  <span className="rounded-full bg-primary-500/10 px-3 py-1.5 font-display text-[0.74rem] font-semibold text-primary-500">
                    {v.time}
                  </span>
                </div>
                <h3 className="text-[1.2rem] font-bold text-ink">{v.name}</h3>
                <p className="mt-1 text-[0.92rem] text-ink-soft">{v.note}</p>
                <Link
                  href={`/visa/${v.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-display text-[0.9rem] font-semibold text-primary-500 hover:text-indigo-600 transition"
                >
                  View Requirements <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OTHER VISAS SECTION */}
      {filteredOther.length > 0 && (
        <div>
          {!hasSearch && (
            <div className="mb-6 text-center">
              <h3 className="font-display text-2xl font-bold text-ink">More Worldwide Destinations</h3>
              <p className="mt-1 text-sm text-ink-soft">We also process visas for the following countries</p>
            </div>
          )}
          {hasSearch && filteredFeatured.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-bold text-ink-soft uppercase tracking-wider">Other Matching Countries</h4>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filteredOther.map((v) => (
              <Link
                key={v.name}
                href={`/visa/${v.slug}`}
                className="flex h-full items-center gap-3 rounded-lg2 border border-ink/10 bg-white p-3.5 shadow-sm transition-all hover:border-primary-500 hover:-translate-y-1 hover:shadow-md2"
              >
                <Flag flag={v.flag} className="text-[1.4rem] shadow-sm" />
                <span className="font-medium text-[0.92rem] text-ink">{v.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* NO RESULTS FOUND STATE */}
      {totalFound === 0 && (
        <div className="text-center py-12 px-4 bg-white border border-slate-200 rounded-3xl shadow-sm max-w-lg mx-auto">
          <div className="text-4xl mb-3">🌐</div>
          <h3 className="text-lg font-bold text-ink mb-1">No destination found matching &quot;{searchQuery}&quot;</h3>
          <p className="text-xs text-ink-soft mb-6 leading-relaxed">
            Don&apos;t worry! We assist with visas for almost any country in the world. Contact our visa experts directly on WhatsApp.
          </p>
          <a
            href={wa(`Hi Buraq e Taiba, I want visa assistance for ${searchQuery}. Please share details.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa text-xs px-6 py-3 font-bold inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>Inquire About {searchQuery} Visa on WhatsApp</span>
          </a>
        </div>
      )}
    </div>
  );
}
