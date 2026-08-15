"use server";

import { cookies } from "next/headers";
import {
  getPackages,
  savePackages,
  getInquiries,
  saveInquiry,
  updateInquiryStatus,
  deleteInquiry,
  Pkg,
  Inquiry,
} from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "buraq123";

export async function loginAdmin(password: string): Promise<{ success: boolean; error?: string }> {
  if (password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });
    return { success: true };
  }
  return { success: false, error: "Incorrect password" };
}

export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}

export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");
  return session?.value === "authenticated";
}

export async function getDbStatusAction(): Promise<{ supabaseActive: boolean }> {
  return { supabaseActive: isSupabaseConfigured() };
}

/* --- Packages Actions --- */

export async function fetchPackages(): Promise<Pkg[]> {
  return getPackages();
}

export async function savePackage(pkg: Omit<Pkg, "id"> & { id?: string }): Promise<{ success: boolean; error?: string }> {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: "Unauthorized" };
  }

  const packages = await getPackages();
  const packageId = pkg.id || pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const newPackage: Pkg = {
    ...pkg,
    id: packageId,
    imageUrl: pkg.imageUrl || "/images/umrah/economy-umrah.jpg",
  };

  const existingIndex = packages.findIndex((p) => p.id === packageId);
  if (existingIndex > -1) {
    packages[existingIndex] = newPackage;
  } else {
    packages.push(newPackage);
  }

  const saved = await savePackages(packages);
  if (saved) {
    revalidatePath("/umrah");
    revalidatePath("/");
    return { success: true };
  }
  return { success: false, error: "Failed to save to database" };
}

export async function deletePackage(id: string): Promise<{ success: boolean; error?: string }> {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: "Unauthorized" };
  }

  let packages = await getPackages();
  const exists = packages.some((p) => p.id === id);
  if (!exists) {
    return { success: false, error: "Package not found" };
  }

  packages = packages.filter((p) => p.id !== id);
  const saved = await savePackages(packages);
  if (saved) {
    revalidatePath("/umrah");
    revalidatePath("/");
    return { success: true };
  }
  return { success: false, error: "Failed to delete from database" };
}

/* --- Inquiries / Leads Actions --- */

export async function fetchInquiriesAction(): Promise<Inquiry[]> {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return [];
  }
  return getInquiries();
}

export async function submitInquiryAction(
  inquiry: Omit<Inquiry, "id" | "createdAt" | "status">
): Promise<{ success: boolean; data?: Inquiry; error?: string }> {
  const result = await saveInquiry(inquiry);
  if (result) {
    revalidatePath("/admin/dashboard");
    return { success: true, data: result };
  }
  return { success: false, error: "Failed to log inquiry" };
}

export async function updateInquiryStatusAction(
  id: string,
  status: Inquiry["status"]
): Promise<{ success: boolean; error?: string }> {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: "Unauthorized" };
  }

  const updated = await updateInquiryStatus(id, status);
  if (updated) {
    revalidatePath("/admin/dashboard");
    return { success: true };
  }
  return { success: false, error: "Failed to update inquiry status" };
}

export async function deleteInquiryAction(id: string): Promise<{ success: boolean; error?: string }> {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return { success: false, error: "Unauthorized" };
  }

  const deleted = await deleteInquiry(id);
  if (deleted) {
    revalidatePath("/admin/dashboard");
    return { success: true };
  }
  return { success: false, error: "Failed to delete inquiry" };
}
