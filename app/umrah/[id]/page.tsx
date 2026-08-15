import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/home/Faq";
import PackageCard from "@/components/PackageCard";
import { getPackages, getPackageById } from "@/lib/db";
import { umrahPhotos } from "@/lib/photos";
import { wa } from "@/lib/site";
import {
  CheckCircleIcon,
  HotelIcon,
  PlaneIcon,
  BusIcon,
  PinIcon,
  WhatsAppIcon,
  ArrowRight,
  ShieldCheckIcon,
  ClockIcon,
  CalendarIcon,
  UsersIcon,
} from "@/components/Icons";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const packages = await getPackages();
  return packages.map((pkg) => ({
    id: pkg.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const pkg = await getPackageById(id);
  if (!pkg) {
    return { title: "Package Not Found — Buraq e Taiba" };
  }

  return {
    title: `${pkg.name} Package — Umrah Services Karachi`,
    description: `Complete details for ${pkg.name} Umrah package (${pkg.days}). Includes Makkah hotel (${pkg.hotelMakkah}), Madinah hotel (${pkg.hotelMadinah}), Visa, Tickets, Transport & Ziyarat.`,
    alternates: { canonical: `/umrah/${pkg.id}` },
  };
}

export default async function PackageDetailPage({ params }: Props) {
  const { id } = await params;
  const pkg = await getPackageById(id);

  if (!pkg) {
    notFound();
  }

  const allPackages = await getPackages();
  const otherPackages = allPackages.filter((p) => p.id !== pkg.id);

  const heroImage = pkg.imageUrl || umrahPhotos[pkg.name] || "/images/banners/umrah.png";

  const includesList = [
    {
      title: "Umrah Visa & Processing",
      included: pkg.includeVisa,
      desc: "Saudi Ministry of Hajj & Umrah authorized visa filing.",
      category: "VISA & PERMITS",
      icon: "🛂",
    },
    {
      title: "Travel & Health Insurance",
      included: pkg.includeInsurance,
      desc: "Comprehensive COVID & emergency medical coverage included.",
      category: "PROTECTION",
      icon: "🛡️",
    },
    {
      title: "Return Air Tickets",
      included: pkg.includeTickets,
      desc: `${pkg.flight || "Direct Flight"} from Karachi.`,
      category: "FLIGHTS",
      icon: "✈️",
    },
    {
      title: "AC Transport & Transfers",
      included: pkg.includeTransport,
      desc: "Jeddah Airport -> Makkah -> Madinah -> Airport in modern AC buses.",
      category: "GROUND TRANSFERS",
      icon: "🚌",
    },
    {
      title: "Makkah & Madinah Hotels",
      included: pkg.includeHotels,
      desc: `Stay at ${pkg.hotelMakkah} & ${pkg.hotelMadinah}.`,
      category: "ACCOMMODATION",
      icon: "🏨",
    },
    {
      title: "Complimentary Gift Items",
      included: true,
      desc: "Special complimentary Umrah gifts for all pilgrims.",
      category: "GIFTS & PERKS",
      icon: "🎁",
    },
  ];

  const ziyaratList = [
    {
      title: "Makkah Holy Ziyarat Tour",
      included: pkg.ziyaratMakkah,
      category: "MAKKAH AL-MUKARRAMAH",
      icon: "🕋",
      desc: "Guided visit to the most sacred historical sites in Makkah.",
    },
    {
      title: "Madinah Munawwarah Ziyarat Tour",
      included: pkg.ziyaratMadinah,
      category: "MADINAH AL-MUNAWWARAH",
      icon: "🕌",
      desc: "Spiritual tour of blessed mosques and battlegrounds in Madinah.",
    },
    {
      title: "Taif Historical Ziyarat Tour",
      included: pkg.ziyaratTaif,
      category: "TAIF SPECIAL EXCURSION",
      icon: "🏞️",
      desc: "Scenic day trip to the cool mountain city of Taif & Islamic history.",
    },
    {
      title: "Badar Battlefield Ziyarat Tour",
      included: pkg.ziyaratBadar,
      category: "BATTLEFIELD OF BADR",
      icon: "⚔️",
      desc: "Historic pilgrimage tour to the site of the first battle of Islam.",
    },
  ];

  const activeZiyaratList = ziyaratList.filter((z) => z.included);

  return (
    <>
      <PageHero
        crumb={pkg.name}
        arabic="لَبَّيْكَ اللّٰهُمَّ لَبَّيْك"
        title={pkg.name}
        subtitle={`${pkg.days} Package · ${pkg.location} · ${pkg.flight || "Direct Flight"}`}
        image={heroImage}
        imageAlt={pkg.name}
      />

      {/* Main Content Section */}
      <section className="section-pad bg-surface">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column: Details, Includes & Ziyarat */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Package Summary Card */}
              <Reveal>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ink/10 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-ink/8">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-gold-500/15 text-gold-600 border border-gold-500/30 mb-2">
                        {pkg.badge || "Featured Package"}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-ink font-display">{pkg.name}</h2>
                      <p className="text-xs sm:text-sm text-ink-soft flex items-center gap-2 mt-1">
                        <PinIcon className="w-4 h-4 text-primary-500" />
                        <span>{pkg.location}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Duration</span>
                      <div className="text-xl sm:text-2xl font-extrabold text-primary-700 font-display flex items-center gap-1.5 justify-end">
                        <ClockIcon className="w-5 h-5 text-primary-500" />
                        <span>{pkg.days}</span>
                      </div>
                    </div>
                  </div>

                  {/* Room Pricing Options */}
                  <h3 className="text-base font-bold text-ink mb-3 flex items-center gap-2">
                    <UsersIcon className="w-5 h-5 text-primary-500" />
                    <span>Room Rates (PKR per person)</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-3 text-center">
                      <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Sharing</span>
                      <span className="block text-base sm:text-lg font-extrabold text-primary-700 mt-1">
                        {pkg.priceSharing ? pkg.priceSharing.replace(/PKR\s*/i, "") : "-"}
                      </span>
                    </div>
                    <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-3 text-center">
                      <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quad (4 Bed)</span>
                      <span className="block text-base sm:text-lg font-extrabold text-primary-700 mt-1">
                        {pkg.priceQuad ? pkg.priceQuad.replace(/PKR\s*/i, "") : "-"}
                      </span>
                    </div>
                    <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-3 text-center">
                      <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Triple (3 Bed)</span>
                      <span className="block text-base sm:text-lg font-extrabold text-primary-700 mt-1">
                        {pkg.priceTriple ? pkg.priceTriple.replace(/PKR\s*/i, "") : "-"}
                      </span>
                    </div>
                    <div className="bg-sky-50/70 border border-sky-200/80 rounded-2xl p-3 text-center">
                      <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Double (2 Bed)</span>
                      <span className="block text-base sm:text-lg font-extrabold text-primary-700 mt-1">
                        {pkg.priceDouble ? pkg.priceDouble.replace(/PKR\s*/i, "") : "-"}
                      </span>
                    </div>
                  </div>

                  {/* Hotel & Flight Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-ink/8">
                    <div className="flex flex-col justify-between bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                      <div className="flex items-start gap-3">
                        <HotelIcon className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400">Makkah Hotel</span>
                          <span className="text-xs font-bold text-ink block mt-0.5">{pkg.hotelMakkah || "-"}</span>
                          <span className="text-[11px] text-slate-500">{pkg.hotelMakkahDist || "-"}</span>
                        </div>
                      </div>

                      {pkg.hotelMakkahDriveLink && (
                        <a
                          href={pkg.hotelMakkahDriveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-primary-600 hover:text-indigo-700 bg-primary-50/80 hover:bg-primary-100/80 px-2.5 py-1.5 rounded-xl border border-primary-200/80 transition-all shadow-xs"
                        >
                          <span>📁 Makkah Hotel Pics ↗</span>
                        </a>
                      )}
                    </div>

                    <div className="flex flex-col justify-between bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                      <div className="flex items-start gap-3">
                        <HotelIcon className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400">Madinah Hotel</span>
                          <span className="text-xs font-bold text-ink block mt-0.5">{pkg.hotelMadinah || "-"}</span>
                          <span className="text-[11px] text-slate-500">{pkg.hotelMadinahDist || "-"}</span>
                        </div>
                      </div>

                      {pkg.hotelMadinahDriveLink && (
                        <a
                          href={pkg.hotelMadinahDriveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-primary-600 hover:text-indigo-700 bg-primary-50/80 hover:bg-primary-100/80 px-2.5 py-1.5 rounded-xl border border-primary-200/80 transition-all shadow-xs"
                        >
                          <span>📁 Madinah Hotel Pics ↗</span>
                        </a>
                      )}
                    </div>

                    <div className="flex flex-col justify-between bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                      <div className="flex items-start gap-3">
                        <PlaneIcon className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400">Flight Details</span>
                          <span className="text-xs font-bold text-ink block mt-0.5">{pkg.flight || "Direct Flight"}</span>
                          <span className="text-[11px] text-slate-500">{pkg.flightDeparture || "Karachi Departure"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* PACKAGE INCLUDES SECTION */}
              <Reveal delay={0.1}>
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ink/10 shadow-sm relative overflow-hidden">
                  {/* Decorative background glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-ink/8 relative z-10">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary-500/15 via-primary-600/10 to-indigo-600/15 text-primary-600 shadow-sm border border-primary-500/20">
                        <ShieldCheckIcon className="w-6 h-6 text-primary-600" />
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold font-display text-ink">Package Includes</h3>
                        <p className="text-xs sm:text-sm text-ink-soft">Core travel services & amenities included in this package</p>
                      </div>
                    </div>

                    <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>All-Inclusive Verified</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                    {includesList.map((item, idx) => (
                      <div
                        key={idx}
                        className={`group p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                          item.included
                            ? "bg-gradient-to-br from-white via-slate-50/60 to-emerald-50/20 border-emerald-500/25 shadow-sm hover:border-primary-500/40 hover:shadow-md hover:-translate-y-1"
                            : "bg-slate-50/50 border-slate-200/80 opacity-50"
                        }`}
                      >
                        <div>
                          <div className="mb-3">
                            <span className="inline-block text-2xl p-2.5 rounded-xl bg-white border border-ink/8 shadow-sm group-hover:scale-110 transition-transform">
                              {item.icon}
                            </span>
                          </div>

                          <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary-600 block mb-0.5">
                            {item.category}
                          </span>
                          <h4 className={`text-sm sm:text-base font-bold font-display ${item.included ? "text-ink group-hover:text-primary-700" : "text-slate-400 line-through"} transition-colors`}>
                            {item.title}
                          </h4>
                          <p className="text-xs text-ink-soft mt-1 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* DEDICATED SEPARATE ZIYARAT SECTION BELOW PACKAGE INCLUDES (Renders only if active ziyarats exist) */}
              {activeZiyaratList.length > 0 && (
                <Reveal delay={0.15}>
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ink/10 shadow-sm relative overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-ink/8 relative z-10">
                      <div className="flex items-center gap-3.5">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-500/20 via-gold-400/15 to-amber-600/20 text-gold-600 shadow-sm border border-gold-500/30">
                          <span className="text-2xl">🕋</span>
                        </span>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-extrabold font-display text-ink flex items-center gap-2">
                            <span>Included Ziyarat Tours</span>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gold-500/15 text-gold-700 border border-gold-500/30">
                              مقدس زیارات
                            </span>
                          </h3>
                          <p className="text-xs sm:text-sm text-ink-soft">
                            Guided excursions to historic Islamic landmarks & sacred places with expert guiders
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
                      {activeZiyaratList.map((z, idx) => (
                        <div
                          key={idx}
                          className="group p-5 sm:p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between bg-gradient-to-br from-white via-amber-50/30 to-gold-50/20 border-gold-500/30 shadow-sm hover:border-gold-500/60 hover:shadow-md hover:-translate-y-1"
                        >
                          <div>
                            <div className="mb-3">
                              <span className="inline-block text-3xl p-2.5 rounded-2xl bg-white border border-ink/8 shadow-sm group-hover:scale-110 transition-transform">
                                {z.icon}
                              </span>
                            </div>

                            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gold-600 block mb-0.5">
                              {z.category}
                            </span>
                            <h4 className="text-base font-bold font-display text-ink group-hover:text-gold-600 transition-colors mb-1">
                              {z.title}
                            </h4>
                            <p className="text-xs text-ink-soft leading-relaxed">
                              {z.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

            </div>

            {/* Right Column: Sticky Booking & WhatsApp Box */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                
                <div className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white rounded-3xl p-6 sm:p-7 border border-gold-500/30 shadow-xl relative overflow-hidden">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/40 text-xs font-bold mb-4">
                    <span>Instantly Bookable</span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white mb-1">
                    Book {pkg.name}
                  </h3>
                  <p className="text-xs text-slate-300 mb-5">
                    Select your preferred room category and send inquiry directly on WhatsApp for instant seat confirmation.
                  </p>

                  <div className="bg-navy-950/80 p-4 rounded-2xl border border-navy-800 mb-6">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Starting Rate</span>
                    <div className="text-2xl font-extrabold text-gold-300 font-display mt-0.5">
                      PKR {pkg.priceSharing ? pkg.priceSharing.replace(/PKR\s*/i, "") : pkg.price.replace(/PKR\s*/i, "")}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">per person on sharing basis</span>
                  </div>

                  <a
                    href={wa(`Hi Buraq e Taiba, I want to book the ${pkg.name} (${pkg.days}) package. Please share details and available flight dates.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-wa w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 shadow-wa hover:scale-102 transition-transform mb-4"
                  >
                    <WhatsAppIcon className="w-5 h-5 fill-current" />
                    <span>Inquire on WhatsApp 💬</span>
                  </a>

                  <div className="text-center">
                    <span className="text-[11px] text-slate-400 block">
                      ⚡ Quick 15-minute response on WhatsApp
                    </span>
                  </div>
                </div>

                {/* Guarantee Card */}
                <div className="bg-white rounded-3xl p-5 border border-ink/10 shadow-sm">
                  <h4 className="text-xs font-bold text-ink uppercase tracking-wider mb-3">Why Book With Us</h4>
                  <ul className="space-y-2.5 text-xs text-ink-soft">
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Saudi Ministry Authorized Visa Filing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Neat & Clean Hotels</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Nusuk Verified Hotels</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>24/7 Makkah & Madina Staff Available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Transport Staff Available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Ziyarat Guiders</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Karachi Ground Staff Support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>No Hidden Charges Guarantee</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

          </div>

          {/* Other Umrah Packages */}
          {otherPackages.length > 0 && (
            <div className="mt-16 pt-12 border-t border-ink/10">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-ink">Explore Other Packages</h3>
                  <p className="text-xs sm:text-sm text-ink-soft mt-1">Compare with our other popular Umrah offerings from Karachi</p>
                </div>
                <Link href="/umrah" className="btn btn-outline btn-sm text-xs">
                  View All Packages <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {otherPackages.map((otherPkg) => (
                  <PackageCard key={otherPkg.id} pkg={otherPkg} />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-white pb-24">
        <div className="container-x">
          <CtaBand
            title={`Ready for the ${pkg.name} journey?`}
            text="Contact our Umrah advisors on WhatsApp to confirm your travel dates and customized itinerary."
          />
        </div>
      </section>
    </>
  );
}
