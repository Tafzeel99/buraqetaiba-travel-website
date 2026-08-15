import fs from "fs";
import path from "path";
import { supabase, isSupabaseConfigured } from "./supabase";

export type Pkg = {
  id: string;
  name: string;
  badge?: string;
  badgeGold?: boolean;
  location: string;
  price: string;
  priceSharing?: string;
  priceQuad?: string;
  priceTriple?: string;
  priceDouble?: string;
  days: string; // "20 Days"
  flight: string;
  flightDeparture?: string;
  hotelMakkah: string;
  hotelMakkahDist: string;
  hotelMakkahDriveLink?: string;
  hotelMadinah: string;
  hotelMadinahDist: string;
  hotelMadinahDriveLink?: string;
  // Includes
  includeVisa?: boolean;
  includeInsurance?: boolean;
  includeTickets?: boolean;
  includeTransport?: boolean;
  includeHotels?: boolean;
  // Ziyarats
  ziyaratMakkah?: boolean;
  ziyaratMadinah?: boolean;
  ziyaratTaif?: boolean;
  ziyaratBadar?: boolean;
  imageLabel: string;
  imageUrl?: string;
};

export type Inquiry = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  type: "contact" | "custom_umrah" | "visa_eligibility" | "package_inquiry";
  details?: string;
  status: "new" | "contacted" | "confirmed" | "cancelled";
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const PKG_FILE_PATH = path.join(DATA_DIR, "packages.json");
const INQ_FILE_PATH = path.join(DATA_DIR, "inquiries.json");

const defaultPackages: Pkg[] = [
  {
    id: "economy-umrah",
    name: "Economy Umrah",
    badge: "Best Seller",
    badgeGold: true,
    location: "Makkah & Madinah · 4★ hotels",
    price: "PKR 245k",
    priceSharing: "PKR 245k",
    priceQuad: "PKR 260k",
    priceTriple: "PKR 280k",
    priceDouble: "PKR 310k",
    days: "14 Days",
    flight: "PIA / Saudia (Indirect)",
    hotelMakkah: "Dar Al Eiman",
    hotelMakkahDist: "600m from Haram",
    hotelMadinah: "Al Aqeeq",
    hotelMadinahDist: "300m from Nabawi",
    includeVisa: true,
    includeInsurance: true,
    includeTickets: true,
    includeTransport: true,
    includeHotels: true,
    ziyaratMakkah: true,
    ziyaratMadinah: true,
    ziyaratTaif: false,
    ziyaratBadar: false,
    imageLabel: "Makkah / hotel photo",
    imageUrl: "/images/umrah/economy-umrah.jpg",
  },
  {
    id: "premium-umrah",
    name: "Premium Umrah",
    badge: "Most Popular",
    location: "Makkah & Madinah · 5★ hotels",
    price: "PKR 495k",
    priceSharing: "PKR 495k",
    priceQuad: "PKR 520k",
    priceTriple: "PKR 550k",
    priceDouble: "PKR 590k",
    days: "10 Days",
    flight: "Saudia (Direct)",
    hotelMakkah: "Pullman ZamZam",
    hotelMakkahDist: "Haram Courtyard",
    hotelMadinah: "Frontel Al Harithia",
    hotelMadinahDist: "150m from Nabawi",
    includeVisa: true,
    includeInsurance: true,
    includeTickets: true,
    includeTransport: true,
    includeHotels: true,
    ziyaratMakkah: true,
    ziyaratMadinah: true,
    ziyaratTaif: true,
    ziyaratBadar: false,
    imageLabel: "Madinah / hotel photo",
    imageUrl: "/images/umrah/premium-umrah.jpg",
  },
  {
    id: "ramadan-special",
    name: "Ramadan Special",
    badge: "Luxury",
    location: "Last 10 days · 5★ Haram view",
    price: "PKR 720k",
    priceSharing: "PKR 720k",
    priceQuad: "PKR 760k",
    priceTriple: "PKR 810k",
    priceDouble: "PKR 880k",
    days: "12 Days",
    flight: "Saudia / Gulf (Direct)",
    hotelMakkah: "Hilton Suites",
    hotelMakkahDist: "Front Row Haram",
    hotelMadinah: "Oberoi Madinah",
    hotelMadinahDist: "0m from Nabawi",
    includeVisa: true,
    includeInsurance: true,
    includeTickets: true,
    includeTransport: true,
    includeHotels: true,
    ziyaratMakkah: true,
    ziyaratMadinah: true,
    ziyaratTaif: true,
    ziyaratBadar: true,
    imageLabel: "Luxury suite photo",
    imageUrl: "/images/umrah/ramadan-special.jpg",
  },
];

function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PKG_FILE_PATH)) {
    fs.writeFileSync(PKG_FILE_PATH, JSON.stringify(defaultPackages, null, 2), "utf8");
  }
  if (!fs.existsSync(INQ_FILE_PATH)) {
    fs.writeFileSync(INQ_FILE_PATH, JSON.stringify([], null, 2), "utf8");
  }
}

// Map database row to Pkg object safely without explicit any
function rowToPkg(row: Record<string, unknown>): Pkg {
  return {
    id: String(row.id || ""),
    name: String(row.name || ""),
    badge: row.badge ? String(row.badge) : undefined,
    badgeGold: Boolean(row.badge_gold),
    location: String(row.location || ""),
    price: String(row.price || ""),
    priceSharing: row.price_sharing ? String(row.price_sharing) : undefined,
    priceQuad: row.price_quad ? String(row.price_quad) : undefined,
    priceTriple: row.price_triple ? String(row.price_triple) : undefined,
    priceDouble: row.price_double ? String(row.price_double) : undefined,
    days: String(row.days || ""),
    flight: String(row.flight || ""),
    flightDeparture: row.flight_departure || row.flightDeparture ? String(row.flight_departure || row.flightDeparture) : undefined,
    hotelMakkah: String(row.hotel_makkah || ""),
    hotelMakkahDist: String(row.hotel_makkah_dist || ""),
    hotelMakkahDriveLink: row.hotel_makkah_drive_link || row.hotelMakkahDriveLink ? String(row.hotel_makkah_drive_link || row.hotelMakkahDriveLink) : undefined,
    hotelMadinah: String(row.hotel_madinah || ""),
    hotelMadinahDist: String(row.hotel_madinah_dist || ""),
    hotelMadinahDriveLink: row.hotel_madinah_drive_link || row.hotelMadinahDriveLink ? String(row.hotel_madinah_drive_link || row.hotelMadinahDriveLink) : undefined,
    includeVisa: Boolean(row.include_visa),
    includeInsurance: Boolean(row.include_insurance),
    includeTickets: Boolean(row.include_tickets),
    includeTransport: Boolean(row.include_transport),
    includeHotels: Boolean(row.include_hotels),
    ziyaratMakkah: Boolean(row.ziyarat_makkah),
    ziyaratMadinah: Boolean(row.ziyarat_madinah),
    ziyaratTaif: Boolean(row.ziyarat_taif),
    ziyaratBadar: Boolean(row.ziyarat_badar),
    imageLabel: String(row.image_label || "Umrah photo"),
    imageUrl: String(row.image_url || "/images/umrah/economy-umrah.jpg"),
  };
}

// Map Pkg object to Supabase row
function pkgToRow(pkg: Pkg) {
  return {
    id: pkg.id,
    name: pkg.name,
    badge: pkg.badge || null,
    badge_gold: Boolean(pkg.badgeGold),
    location: pkg.location,
    price: pkg.price,
    price_sharing: pkg.priceSharing || null,
    price_quad: pkg.priceQuad || null,
    price_triple: pkg.priceTriple || null,
    price_double: pkg.priceDouble || null,
    days: pkg.days,
    flight: pkg.flight,
    flight_departure: pkg.flightDeparture || null,
    hotel_makkah: pkg.hotelMakkah,
    hotel_makkah_dist: pkg.hotelMakkahDist,
    hotel_makkah_drive_link: pkg.hotelMakkahDriveLink || null,
    hotel_madinah: pkg.hotelMadinah,
    hotel_madinah_dist: pkg.hotelMadinahDist,
    hotel_madinah_drive_link: pkg.hotelMadinahDriveLink || null,
    include_visa: Boolean(pkg.includeVisa),
    include_insurance: Boolean(pkg.includeInsurance),
    include_tickets: Boolean(pkg.includeTickets),
    include_transport: Boolean(pkg.includeTransport),
    include_hotels: Boolean(pkg.includeHotels),
    ziyarat_makkah: Boolean(pkg.ziyaratMakkah),
    ziyarat_madinah: Boolean(pkg.ziyaratMadinah),
    ziyarat_taif: Boolean(pkg.ziyaratTaif),
    ziyarat_badar: Boolean(pkg.ziyaratBadar),
    image_label: pkg.imageLabel,
    image_url: pkg.imageUrl,
  };
}

/* --- Packages Functions --- */

export async function getPackages(): Promise<Pkg[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.from("packages").select("*").order("created_at", { ascending: true });
      if (!error && data && data.length > 0) {
        return (data as Record<string, unknown>[]).map(rowToPkg);
      }
    } catch (e) {
      console.warn("Supabase fetch failed, falling back to JSON:", e);
    }
  }

  try {
    ensureDataFiles();
    const data = fs.readFileSync(PKG_FILE_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read packages:", error);
    return defaultPackages;
  }
}

export async function getPackageById(id: string): Promise<Pkg | null> {
  const packages = await getPackages();
  const decodedId = decodeURIComponent(id).trim().toLowerCase();
  return (
    packages.find(
      (p) =>
        p.id.toLowerCase() === decodedId ||
        p.name.toLowerCase().replace(/\s+/g, "-") === decodedId ||
        p.name.trim().toLowerCase() === decodedId
    ) || null
  );
}

export async function savePackages(packages: Pkg[]): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const rows = packages.map(pkgToRow);
      const { error } = await supabase.from("packages").upsert(rows);
      if (!error) {
        return true;
      }
      console.error("Supabase packages save error:", error);
    } catch (e) {
      console.error("Supabase packages save exception:", e);
    }
  }

  try {
    ensureDataFiles();
    fs.writeFileSync(PKG_FILE_PATH, JSON.stringify(packages, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Failed to save packages to JSON:", error);
    return false;
  }
}

/* --- Inquiries / Leads Functions --- */

export async function getInquiries(): Promise<Inquiry[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });
      if (!error && data) {
        return (data as Record<string, unknown>[]).map((r) => ({
          id: String(r.id || ""),
          name: String(r.name || ""),
          phone: String(r.phone || ""),
          email: r.email ? String(r.email) : undefined,
          type: (r.type as Inquiry["type"]) || "contact",
          details: r.details ? String(r.details) : undefined,
          status: (r.status as Inquiry["status"]) || "new",
          createdAt: String(r.created_at || new Date().toISOString()),
        }));
      }
    } catch (e) {
      console.warn("Supabase inquiries fetch error:", e);
    }
  }

  try {
    ensureDataFiles();
    const data = fs.readFileSync(INQ_FILE_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read inquiries:", error);
    return [];
  }
}

export async function saveInquiry(inquiry: Omit<Inquiry, "id" | "createdAt" | "status">): Promise<Inquiry | null> {
  const newInquiry: Inquiry = {
    ...inquiry,
    id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from("inquiries").insert({
        id: newInquiry.id,
        name: newInquiry.name,
        phone: newInquiry.phone,
        email: newInquiry.email || null,
        type: newInquiry.type,
        details: newInquiry.details || null,
        status: newInquiry.status,
        created_at: newInquiry.createdAt,
      });
      if (!error) {
        return newInquiry;
      }
      console.error("Supabase insert inquiry error:", error);
    } catch (e) {
      console.error("Supabase insert inquiry exception:", e);
    }
  }

  try {
    ensureDataFiles();
    const inquiries = await getInquiries();
    inquiries.unshift(newInquiry);
    fs.writeFileSync(INQ_FILE_PATH, JSON.stringify(inquiries, null, 2), "utf8");
    return newInquiry;
  } catch (error) {
    console.error("Failed to save inquiry to JSON:", error);
    return null;
  }
}

export async function updateInquiryStatus(id: string, status: Inquiry["status"]): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from("inquiries").update({ status }).eq("id", id);
      if (!error) return true;
    } catch (e) {
      console.error("Supabase update inquiry error:", e);
    }
  }

  try {
    ensureDataFiles();
    const inquiries = await getInquiries();
    const target = inquiries.find((i) => i.id === id);
    if (target) {
      target.status = status;
      fs.writeFileSync(INQ_FILE_PATH, JSON.stringify(inquiries, null, 2), "utf8");
      return true;
    }
    return false;
  } catch (error) {
    console.error("Failed to update inquiry status:", error);
    return false;
  }
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from("inquiries").delete().eq("id", id);
      if (!error) return true;
    } catch (e) {
      console.error("Supabase delete inquiry error:", e);
    }
  }

  try {
    ensureDataFiles();
    let inquiries = await getInquiries();
    inquiries = inquiries.filter((i) => i.id !== id);
    fs.writeFileSync(INQ_FILE_PATH, JSON.stringify(inquiries, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Failed to delete inquiry:", error);
    return false;
  }
}
