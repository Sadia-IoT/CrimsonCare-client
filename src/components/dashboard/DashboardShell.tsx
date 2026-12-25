"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/components/auth/AuthProvider";

const links = [
  { href: "/dashboard", label: "Overview", roles: ["admin", "donor", "volunteer"] },
  { href: "/dashboard/profile", label: "Profile", roles: ["admin", "donor", "volunteer"] },
  { href: "/dashboard/my-donation-requests", label: "My requests", roles: ["donor"] },
  { href: "/dashboard/create-donation-request", label: "Create request", roles: ["donor"] },
  { href: "/dashboard/all-blood-donation-request", label: "All requests", roles: ["admin", "volunteer"] },
  { href: "/dashboard/all-users", label: "Users", roles: ["admin"] },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, router, user]);

  if (loading) {
    return (
      <main className="dashboard-loading" role="status">
        Loading dashboard…
      </main>
    );
  }
  if (!user) return null;

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" href="/">
          CrimsonCare
        </Link>
        <nav aria-label="Dashboard navigation" className="dashboard-nav">
          {links
            .filter((link) => link.roles.includes(user.role))
            .map((link) => (
              <Link
                aria-current={pathname === link.href ? "page" : undefined}
                className="dashboard-nav-link"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
        </nav>
        <div className="dashboard-account">
          <span>{user.name}</span>
          <button type="button" onClick={() => void logout().then(() => router.replace("/"))}>
            Logout
          </button>
        </div>
      </aside>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
