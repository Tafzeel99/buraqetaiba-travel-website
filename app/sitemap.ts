import type { MetadataRoute } from "next";
import { tours } from "@/lib/tours";
import { visaData } from "@/lib/visa-data";
import { insurancePlans } from "@/lib/insurance";

const BASE = "https://buraqetaiba.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/umrah`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/visa`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/tours`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/hotels`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/travel-insurance`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const tourPages: MetadataRoute.Sitemap = tours.map((t) => ({
    url: `${BASE}/tours/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const visaPages: MetadataRoute.Sitemap = visaData.map((v) => ({
    url: `${BASE}/visa/${v.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const insurancePages: MetadataRoute.Sitemap = insurancePlans.map((p) => ({
    url: `${BASE}/travel-insurance/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...tourPages, ...visaPages, ...insurancePages];
}
