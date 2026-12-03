import DashboardShell from "./components/DashboardShell";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
