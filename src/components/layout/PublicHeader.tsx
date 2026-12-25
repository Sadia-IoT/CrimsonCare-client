"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { BrandMark } from "./BrandMark";
import { useAuth } from "@/components/auth/AuthProvider";

const links = [
  { href: "/donation-requests", label: "Requests" },
  { href: "/search-donors", label: "Find donors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="site-header">
      <div className="site-header-inner page-container">
        <Link
          aria-label="CrimsonCare home"
          className="brand-lockup"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark />
          <span className="brand-wordmark">
            Crimson<span>Care</span>
          </span>
        </Link>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {links.map(({ href, label }) => (
            <Link
              aria-current={pathname === href ? "page" : undefined}
              className="nav-link"
              href={href}
              key={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          {user ? (
            <>
              <Link className="nav-link" href="/funding" onClick={() => setMenuOpen(false)}>
                Funding
              </Link>
              <details className="account-menu">
                <summary aria-label={`Account menu for ${user.name}`}>
                  <span className="nav-user-avatar" aria-hidden="true">
                    {user.image ? (
                      // The auth provider accepts user supplied remote avatar URLs.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={user.image} alt="" />
                    ) : (
                      user.name.trim().charAt(0).toUpperCase()
                    )}
                  </span>
                  <span>{user.name}</span>
                </summary>
                <div className="account-menu-panel">
                  <Link href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                  <button type="button" onClick={() => void logout()}>Logout</button>
                </div>
              </details>
            </>
          ) : (
            <Link
              className="button button-small button-primary nav-login"
              href="/login"
              onClick={() => setMenuOpen(false)}
            >
              Sign in
            </Link>
          )}
          <button
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="theme-toggle"
            onClick={toggleTheme}
            type="button"
          >
            {theme === "light" ? (
              <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
              </svg>
            ) : (
              <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                <path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
