import Link from "next/link";

export function PublicHeader() {
  return (
    <header className="public-header">
      <Link className="brand" href="/" aria-label="CrimsonCare home">
        CrimsonCare
      </Link>
      <nav className="public-nav" aria-label="Main navigation">
        <a href="/donation-requests">Requests</a>
        <a href="/login">Login</a>
      </nav>
    </header>
  );
}
