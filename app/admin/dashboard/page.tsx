import { redirect } from "next/navigation";
import { checkAdminAuth, fetchPackages, fetchInquiriesAction, getDbStatusAction } from "@/app/actions";
import DashboardClient from "@/components/admin/DashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const [packages, inquiries, dbStatus] = await Promise.all([
    fetchPackages(),
    fetchInquiriesAction(),
    getDbStatusAction(),
  ]);

  return (
    <DashboardClient
      initialPackages={packages}
      initialInquiries={inquiries}
      supabaseActive={dbStatus.supabaseActive}
    />
  );
}
