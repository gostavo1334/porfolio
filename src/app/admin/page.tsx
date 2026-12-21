import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { getPortfolioData, getStorageMode } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio Admin",
  description: "Protected dashboard for managing portfolio content.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = configured && (await isAdminAuthenticated());

  if (!authenticated) {
    return <AdminLogin configured={configured} />;
  }

  const initialData = await getPortfolioData();
  const storageMode = getStorageMode();

  return (
    <AdminDashboard initialData={initialData} storageMode={storageMode} />
  );
}
