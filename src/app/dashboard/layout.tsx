import type { ReactNode } from "react";
import { Suspense } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<main className="dashboard-loading" role="status">Loading dashboard…</main>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
