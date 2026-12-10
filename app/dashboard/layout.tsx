import DashboardShell from "./components/DashboardShell";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/utils/modules/auth";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const token = (await cookies()).get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") redirect("/login");

  return (
    <>
      {/* Hide the main website Header/Footer only on dashboard */}
      <style>{`
        body > header {
          display: none !important;
        }

        body > footer {
          display: none !important;
        }
      `}</style>

      <DashboardShell>{children}</DashboardShell>
    </>
  );
}
