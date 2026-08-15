"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  logoutAdmin,
  savePackage,
  deletePackage,
  updateInquiryStatusAction,
  deleteInquiryAction,
} from "@/app/actions";
import { Pkg, Inquiry } from "@/lib/db";
import { KaabaIcon, WhatsAppIcon } from "@/components/Icons";
import Image from "next/image";
import { wa } from "@/lib/site";

export default function DashboardClient({
  initialPackages,
  initialInquiries,
  supabaseActive,
}: {
  initialPackages: Pkg[];
  initialInquiries: Inquiry[];
  supabaseActive: boolean;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"packages" | "inquiries" | "system">("packages");
  const [packages, setPackages] = useState<Pkg[]>(initialPackages);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [inquirySearch, setInquirySearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<Pkg | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [badge, setBadge] = useState("");
  const [badgeGold, setBadgeGold] = useState(false);
  const [location, setLocation] = useState("Makkah & Madinah");
  const [price, setPrice] = useState("");
  const [priceSharing, setPriceSharing] = useState("");
  const [priceQuad, setPriceQuad] = useState("");
  const [priceTriple, setPriceTriple] = useState("");
  const [priceDouble, setPriceDouble] = useState("");
  const [days, setDays] = useState("14 Days");
  const [flight, setFlight] = useState("PIA / Saudia (Indirect)");
  const [flightDeparture, setFlightDeparture] = useState("Karachi Departure");
  const [hotelMakkah, setHotelMakkah] = useState("");
  const [hotelMakkahDist, setHotelMakkahDist] = useState("");
  const [hotelMakkahDriveLink, setHotelMakkahDriveLink] = useState("");
  const [hotelMadinah, setHotelMadinah] = useState("");
  const [hotelMadinahDist, setHotelMadinahDist] = useState("");
  const [hotelMadinahDriveLink, setHotelMadinahDriveLink] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/umrah/economy-umrah.jpg");

  // Includes states
  const [includeVisa, setIncludeVisa] = useState(true);
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [includeTickets, setIncludeTickets] = useState(true);
  const [includeTransport, setIncludeTransport] = useState(true);
  const [includeHotels, setIncludeHotels] = useState(true);

  // Ziyarat states
  const [ziyaratMakkah, setZiyaratMakkah] = useState(false);
  const [ziyaratMadinah, setZiyaratMadinah] = useState(false);
  const [ziyaratTaif, setZiyaratTaif] = useState(false);
  const [ziyaratBadar, setZiyaratBadar] = useState(false);

  const handleLogout = async () => {
    await logoutAdmin();
    router.push("/admin/login");
    router.refresh();
  };

  const openNewForm = () => {
    setEditingPkg(null);
    setName("");
    setBadge("");
    setBadgeGold(false);
    setLocation("Makkah & Madinah");
    setPrice("");
    setPriceSharing("");
    setPriceQuad("");
    setPriceTriple("");
    setPriceDouble("");
    setDays("14 Days");
    setFlight("PIA / Saudia (Indirect)");
    setFlightDeparture("Karachi Departure");
    setHotelMakkah("");
    setHotelMakkahDist("");
    setHotelMakkahDriveLink("");
    setHotelMadinah("");
    setHotelMadinahDist("");
    setHotelMadinahDriveLink("");
    setImageUrl("/images/umrah/economy-umrah.jpg");
    setIncludeVisa(true);
    setIncludeInsurance(true);
    setIncludeTickets(true);
    setIncludeTransport(true);
    setIncludeHotels(true);
    setZiyaratMakkah(true);
    setZiyaratMadinah(true);
    setZiyaratTaif(false);
    setZiyaratBadar(false);
    setError("");
    setIsFormOpen(true);
  };

  const openEditForm = (pkg: Pkg) => {
    setEditingPkg(pkg);
    setName(pkg.name);
    setBadge(pkg.badge || "");
    setBadgeGold(!!pkg.badgeGold);
    setLocation(pkg.location);
    setPrice(pkg.price);
    setPriceSharing(pkg.priceSharing || "");
    setPriceQuad(pkg.priceQuad || "");
    setPriceTriple(pkg.priceTriple || "");
    setPriceDouble(pkg.priceDouble || "");
    setDays(pkg.days || "");
    setFlight(pkg.flight || "");
    setFlightDeparture(pkg.flightDeparture || "Karachi Departure");
    setHotelMakkah(pkg.hotelMakkah || "");
    setHotelMakkahDist(pkg.hotelMakkahDist || "");
    setHotelMakkahDriveLink(pkg.hotelMakkahDriveLink || "");
    setHotelMadinah(pkg.hotelMadinah || "");
    setHotelMadinahDist(pkg.hotelMadinahDist || "");
    setHotelMadinahDriveLink(pkg.hotelMadinahDriveLink || "");
    setImageUrl(pkg.imageUrl || "/images/umrah/economy-umrah.jpg");
    setIncludeVisa(!!pkg.includeVisa);
    setIncludeInsurance(!!pkg.includeInsurance);
    setIncludeTickets(!!pkg.includeTickets);
    setIncludeTransport(!!pkg.includeTransport);
    setIncludeHotels(!!pkg.includeHotels);
    setZiyaratMakkah(!!pkg.ziyaratMakkah);
    setZiyaratMadinah(!!pkg.ziyaratMadinah);
    setZiyaratTaif(!!pkg.ziyaratTaif);
    setZiyaratBadar(!!pkg.ziyaratBadar);
    setError("");
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !days || !flight || !hotelMakkah || !hotelMadinah) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    const pkgData: Omit<Pkg, "id"> & { id?: string } = {
      ...(editingPkg ? { id: editingPkg.id } : {}),
      name,
      badge: badge || undefined,
      badgeGold,
      location,
      price,
      priceSharing: priceSharing || undefined,
      priceQuad: priceQuad || undefined,
      priceTriple: priceTriple || undefined,
      priceDouble: priceDouble || undefined,
      days,
      flight,
      flightDeparture: flightDeparture || undefined,
      hotelMakkah,
      hotelMakkahDist,
      hotelMakkahDriveLink: hotelMakkahDriveLink || undefined,
      hotelMadinah,
      hotelMadinahDist,
      hotelMadinahDriveLink: hotelMadinahDriveLink || undefined,
      includeVisa,
      includeInsurance,
      includeTickets,
      includeTransport,
      includeHotels,
      ziyaratMakkah,
      ziyaratMadinah,
      ziyaratTaif,
      ziyaratBadar,
      imageLabel: name,
      imageUrl,
    };

    const res = await savePackage(pkgData);
    setLoading(false);

    if (res.success) {
      setIsFormOpen(false);
      router.refresh();
      // Optimistic update
      const updatedId = editingPkg ? editingPkg.id : name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const fullPkg: Pkg = { ...pkgData, id: updatedId, imageLabel: name };
      if (editingPkg) {
        setPackages(packages.map((p) => (p.id === updatedId ? fullPkg : p)));
      } else {
        setPackages([...packages, fullPkg]);
      }
    } else {
      setError(res.error || "Something went wrong.");
    }
  };

  const handleDeletePkg = async (id: string, pkgName: string) => {
    if (!confirm(`Are you sure you want to delete "${pkgName}"?`)) return;
    const res = await deletePackage(id);
    if (res.success) {
      setPackages(packages.filter((p) => p.id !== id));
      router.refresh();
    } else {
      alert(res.error || "Failed to delete package.");
    }
  };

  const handleUpdateInquiryStatus = async (id: string, newStatus: Inquiry["status"]) => {
    const res = await updateInquiryStatusAction(id, newStatus);
    if (res.success) {
      setInquiries(inquiries.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq)));
    } else {
      alert("Failed to update inquiry status.");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead inquiry?")) return;
    const res = await deleteInquiryAction(id);
    if (res.success) {
      setInquiries(inquiries.filter((inq) => inq.id !== id));
    } else {
      alert("Failed to delete inquiry.");
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === "all" || inq.status === statusFilter;
    const matchesSearch =
      inq.name.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.phone.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      (inq.details && inq.details.toLowerCase().includes(inquirySearch.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 font-body">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-navy-900/80 p-6 rounded-2xl border border-navy-800 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
              <KaabaIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold font-display text-white">
                Buraq e Taiba Admin Portal
              </h1>
              <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                <span className={`w-2 h-2 rounded-full ${supabaseActive ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
                <span>Engine: {supabaseActive ? "Supabase PostgreSQL Database" : "Local JSON File Storage"}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 rounded-xl transition"
          >
            Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-navy-900/90 p-2 rounded-2xl border border-navy-800">
          <button
            onClick={() => setActiveTab("packages")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
              activeTab === "packages"
                ? "bg-gold-500 text-navy-950 font-bold shadow-gold"
                : "text-slate-300 hover:text-white hover:bg-navy-800"
            }`}
          >
            📦 Packages ({packages.length})
          </button>

          <button
            onClick={() => setActiveTab("inquiries")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === "inquiries"
                ? "bg-gold-500 text-navy-950 font-bold shadow-gold"
                : "text-slate-300 hover:text-white hover:bg-navy-800"
            }`}
          >
            <span>💬 Customer Leads ({inquiries.length})</span>
            {inquiries.filter((i) => i.status === "new").length > 0 && (
              <span className="px-2 py-0.5 text-[10px] rounded-full bg-emerald-500 text-navy-950 font-bold">
                {inquiries.filter((i) => i.status === "new").length} New
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("system")}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
              activeTab === "system"
                ? "bg-gold-500 text-navy-950 font-bold shadow-gold"
                : "text-slate-300 hover:text-white hover:bg-navy-800"
            }`}
          >
            ⚡ Database & Status
          </button>
        </div>

        {/* TAB 1: PACKAGES */}
        {activeTab === "packages" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Manage Travel Packages</h2>
              <button
                onClick={openNewForm}
                className="btn btn-gold px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md"
              >
                + Add New Package
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between"
                >
                  <div className="relative h-44 w-full bg-navy-950">
                    <Image
                      src={pkg.imageUrl || "/images/umrah/economy-umrah.jpg"}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
                    {pkg.badge && (
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-gold-500 text-navy-950">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 space-y-3">
                    <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                    <p className="text-xs text-slate-400">{pkg.location} · {pkg.days}</p>
                    <div className="text-gold-300 font-bold text-lg">{pkg.price}</div>

                    <div className="text-xs text-slate-300 space-y-1.5 bg-navy-950/60 p-3 rounded-xl border border-navy-800">
                      <div><strong className="text-slate-400">Makkah Hotel:</strong> {pkg.hotelMakkah} ({pkg.hotelMakkahDist})</div>
                      <div><strong className="text-slate-400">Madinah Hotel:</strong> {pkg.hotelMadinah} ({pkg.hotelMadinahDist})</div>
                      <div><strong className="text-slate-400">Flight:</strong> {pkg.flight}</div>
                      <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-navy-800/80">
                        {pkg.ziyaratMakkah && <span className="text-[10px] bg-gold-500/10 text-gold-300 border border-gold-500/20 px-2 py-0.5 rounded-md">🕋 Makkah Ziyarat</span>}
                        {pkg.ziyaratMadinah && <span className="text-[10px] bg-gold-500/10 text-gold-300 border border-gold-500/20 px-2 py-0.5 rounded-md">🕌 Madinah Ziyarat</span>}
                        {pkg.ziyaratTaif && <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-md">🏞️ Taif</span>}
                        {pkg.ziyaratBadar && <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-md">⚔️ Badar</span>}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-navy-950/80 border-t border-navy-800 flex items-center justify-end gap-3">
                    <button
                      onClick={() => openEditForm(pkg)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-sky-400 hover:bg-sky-400/10 border border-sky-400/30 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeletePkg(pkg.id, pkg.name)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-400/10 border border-rose-400/30 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: INQUIRIES & LEADS */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-white">Customer Leads & Inquiries</h2>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search name, phone..."
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  className="bg-navy-900 border border-navy-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-gold-500 outline-none w-full sm:w-48"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-navy-900 border border-navy-700 rounded-xl px-3.5 py-2 text-xs text-white focus:border-gold-500 outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New Only</option>
                  <option value="contacted">Contacted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="bg-navy-900/60 border border-navy-800 rounded-2xl p-12 text-center text-slate-400 text-sm">
                No customer inquiries found matching your filters.
              </div>
            ) : (
              <div className="bg-navy-900 border border-navy-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-navy-950 text-slate-400 border-b border-navy-800 uppercase text-[11px] font-semibold">
                      <tr>
                        <th className="py-3.5 px-4">Date</th>
                        <th className="py-3.5 px-4">Customer</th>
                        <th className="py-3.5 px-4">Type</th>
                        <th className="py-3.5 px-4">Details</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-navy-800/60 text-slate-300">
                      {filteredInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-navy-800/40 transition">
                          <td className="py-4 px-4 text-slate-400 whitespace-nowrap text-xs">
                            {new Date(inq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-bold text-white">{inq.name}</div>
                            <div className="text-xs text-slate-400">{inq.phone}</div>
                            {inq.email && <div className="text-[11px] text-slate-500">{inq.email}</div>}
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-navy-800 text-gold-300 border border-navy-700">
                              {inq.type}
                            </span>
                          </td>
                          <td className="py-4 px-4 max-w-xs text-xs text-slate-300">
                            {inq.details || "—"}
                          </td>
                          <td className="py-4 px-4">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                handleUpdateInquiryStatus(inq.id, e.target.value as Inquiry["status"])
                              }
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold outline-none border cursor-pointer ${
                                inq.status === "new"
                                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                                  : inq.status === "contacted"
                                  ? "bg-sky-500/20 text-sky-300 border-sky-500/40"
                                  : inq.status === "confirmed"
                                  ? "bg-gold-500/20 text-gold-300 border-gold-500/40"
                                  : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                              }`}
                            >
                              <option value="new" className="bg-navy-900 text-white">New</option>
                              <option value="contacted" className="bg-navy-900 text-white">Contacted</option>
                              <option value="confirmed" className="bg-navy-900 text-white">Confirmed</option>
                              <option value="cancelled" className="bg-navy-900 text-white">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-4 px-4 text-right whitespace-nowrap space-x-2">
                            <a
                              href={wa(`Assalam-o-Alaikum ${inq.name}, following up regarding your inquiry with Buraq e Taiba.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30 text-xs font-semibold"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="px-2.5 py-1.5 rounded-lg text-rose-400 hover:bg-rose-500/20 border border-rose-500/30 text-xs"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SYSTEM STATUS */}
        {activeTab === "system" && (
          <div className="bg-navy-900 border border-navy-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-white">Database & System Status</h2>

            <div className="p-4 rounded-xl border bg-navy-950 border-navy-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${supabaseActive ? "bg-emerald-400" : "bg-amber-400"}`} />
                <span className="font-bold text-white text-base">
                  Active Storage Engine: {supabaseActive ? "Supabase PostgreSQL Database" : "Local JSON Storage"}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {supabaseActive
                  ? "All updates and inquiries are synchronized live with Supabase cloud database."
                  : "Currently operating using local JSON files (data/packages.json and data/inquiries.json). To switch to Supabase for production deployments (e.g. Vercel), add environment variables."}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gold-300">Supabase Environment Variables</h3>
              <pre className="bg-navy-950 p-4 rounded-xl text-xs text-slate-300 font-mono border border-navy-800 overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key`}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Package Edit/Add Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-navy-900 border border-navy-700 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-navy-800 pb-4">
              <h3 className="text-xl font-bold text-white">
                {editingPkg ? `Edit Package: ${editingPkg.name}` : "Create New Package"}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-slate-400 hover:text-white text-lg"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="p-3 bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Package Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Badge Tag (e.g. Best Seller)</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Starting Price *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PKR 245k"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Duration *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 14 Days"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Makkah Hotel *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dar Al Eiman"
                    value={hotelMakkah}
                    onChange={(e) => setHotelMakkah(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Makkah Distance</label>
                  <input
                    type="text"
                    placeholder="e.g. 600m from Haram"
                    value={hotelMakkahDist}
                    onChange={(e) => setHotelMakkahDist(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-300 mb-1 font-semibold">Makkah Hotel Photos Folder Link (Drive / Gallery Link)</label>
                  <input
                    type="url"
                    placeholder="e.g. https://drive.google.com/drive/folders/your-makkah-folder-id"
                    value={hotelMakkahDriveLink}
                    onChange={(e) => setHotelMakkahDriveLink(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Madinah Hotel *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Al Aqeeq"
                    value={hotelMadinah}
                    onChange={(e) => setHotelMadinah(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Madinah Distance</label>
                  <input
                    type="text"
                    placeholder="e.g. 300m from Nabawi"
                    value={hotelMadinahDist}
                    onChange={(e) => setHotelMadinahDist(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-300 mb-1 font-semibold">Madinah Hotel Photos Folder Link (Drive / Gallery Link)</label>
                  <input
                    type="url"
                    placeholder="e.g. https://drive.google.com/drive/folders/your-madinah-folder-id"
                    value={hotelMadinahDriveLink}
                    onChange={(e) => setHotelMadinahDriveLink(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Flight Info *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Direct Flight / PIA / Saudia"
                    value={flight}
                    onChange={(e) => setFlight(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Flight Departure Subtext</label>
                  <input
                    type="text"
                    placeholder="e.g. Karachi Departure / Direct Flights"
                    value={flightDeparture}
                    onChange={(e) => setFlightDeparture(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                  />
                </div>
              </div>

              {/* Package Inclusions Toggles */}
              <div className="p-4 bg-navy-950/80 rounded-2xl border border-navy-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  Package Services (Includes)
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeVisa}
                      onChange={(e) => setIncludeVisa(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-900 text-gold-500 focus:ring-gold-500"
                    />
                    <span>Passport/Visa Processing</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeInsurance}
                      onChange={(e) => setIncludeInsurance(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-900 text-gold-500 focus:ring-gold-500"
                    />
                    <span>Travel Insurance</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeTickets}
                      onChange={(e) => setIncludeTickets(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-900 text-gold-500 focus:ring-gold-500"
                    />
                    <span>Air Tickets</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeTransport}
                      onChange={(e) => setIncludeTransport(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-900 text-gold-500 focus:ring-gold-500"
                    />
                    <span>AC Transport</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeHotels}
                      onChange={(e) => setIncludeHotels(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-900 text-gold-500 focus:ring-gold-500"
                    />
                    <span>Hotels Stay</span>
                  </label>
                </div>
              </div>

              {/* Ziyarat Add / Remove Toggles */}
              <div className="p-4 bg-navy-950/80 rounded-2xl border border-gold-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 flex items-center gap-2">
                    <span>🕋 Included Ziyarat Tours (Add / Remove)</span>
                  </h4>
                  <span className="text-[10px] text-slate-400">Check to include, uncheck to remove</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 text-xs text-slate-200 cursor-pointer bg-navy-900/60 p-2.5 rounded-xl border border-navy-800 hover:border-gold-500/40">
                    <input
                      type="checkbox"
                      checked={ziyaratMakkah}
                      onChange={(e) => setZiyaratMakkah(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-950 text-gold-500 focus:ring-gold-500"
                    />
                    <div>
                      <span className="font-bold block text-white">🕋 Makkah Holy Ziyarat Tour</span>
                      <span className="text-[10px] text-slate-400">Include Makkah Ziyarat Excursion</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 text-xs text-slate-200 cursor-pointer bg-navy-900/60 p-2.5 rounded-xl border border-navy-800 hover:border-gold-500/40">
                    <input
                      type="checkbox"
                      checked={ziyaratMadinah}
                      onChange={(e) => setZiyaratMadinah(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-950 text-gold-500 focus:ring-gold-500"
                    />
                    <div>
                      <span className="font-bold block text-white">🕌 Madinah Munawwarah Tour</span>
                      <span className="text-[10px] text-slate-400">Include Madinah Ziyarat Excursion</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 text-xs text-slate-200 cursor-pointer bg-navy-900/60 p-2.5 rounded-xl border border-navy-800 hover:border-gold-500/40">
                    <input
                      type="checkbox"
                      checked={ziyaratTaif}
                      onChange={(e) => setZiyaratTaif(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-950 text-gold-500 focus:ring-gold-500"
                    />
                    <div>
                      <span className="font-bold block text-white">🏞️ Taif Historical Excursion</span>
                      <span className="text-[10px] text-slate-400">Include Taif Day Trip</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 text-xs text-slate-200 cursor-pointer bg-navy-900/60 p-2.5 rounded-xl border border-navy-800 hover:border-gold-500/40">
                    <input
                      type="checkbox"
                      checked={ziyaratBadar}
                      onChange={(e) => setZiyaratBadar(e.target.checked)}
                      className="w-4 h-4 rounded border-navy-700 bg-navy-950 text-gold-500 focus:ring-gold-500"
                    />
                    <div>
                      <span className="font-bold block text-white">⚔️ Badar Battlefield Tour</span>
                      <span className="text-[10px] text-slate-400">Include Battle of Badr Site</span>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Image URL</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-navy-950 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-navy-800">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="btn btn-ghost text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-gold px-6 py-2.5 rounded-xl font-bold"
                >
                  {loading ? "Saving..." : "Save Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
