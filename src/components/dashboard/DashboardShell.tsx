"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/components/auth/AuthProvider";

type Role = "admin" | "donor" | "volunteer";

const links: Array<{ href: string; label: string; roles: Role[] }> = [
  { href: "/dashboard", label: "Overview", roles: ["admin", "donor", "volunteer"] },
  { href: "/dashboard/profile", label: "Profile", roles: ["admin", "donor", "volunteer"] },
  {
    href: "/dashboard/create-donation-request",
    label: "Create request",
    roles: ["admin", "donor", "volunteer"],
  },
  {
    href: "/dashboard/my-donation-requests",
    label: "My requests",
    roles: ["donor", "volunteer"],
  },
  {
    href: "/dashboard/all-blood-donation-request",
    label: "All requests",
    roles: ["admin", "volunteer"],
  },
  { href: "/dashboard/all-users", label: "Users", roles: ["admin"] },
];

function canOpenRoute(pathname: string, role: Role): boolean {
  const path = pathname.replace(/\/+$/, "");
  // Request management for the whole community is limited to admins and
  // volunteers, and user management is limited to admins. Other dashboard
  // pages are available to every signed-in role and enforced by the API.
  if (path.startsWith("/dashboard/all-users")) return role === "admin";
  if (path.startsWith("/dashboard/all-blood-donation-request")) {
    return role === "admin" || role === "volunteer";
  }
  return true;
}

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

  const allowed = canOpenRoute(pathname, user.role);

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
          <span className="dashboard-role">{user.role}</span>
          <button type="button" onClick={() => void logout().then(() => router.replace("/"))}>
            Logout
          </button>
        </div>
      </aside>
      <main className="dashboard-main">
        {allowed ? (
          children
        ) : (
          <div className="dashboard-page">
            <header className="dashboard-page-header">
              <p className="eyebrow">Restricted</p>
              <h1>You do not have access to this page.</h1>
              <p className="dashboard-page-subtitle">
                This section is not available for the {user.role} role. Use the
                links in the sidebar to continue.
              </p>
            </header>
            <Link className="button button-primary" href="/dashboard">
              Back to dashboard
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
