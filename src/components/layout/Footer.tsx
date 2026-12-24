import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand">
          <Link className="brand-lockup" href="/">
            <BrandMark />
            <span className="brand-wordmark">
              Crimson<span>Care</span>
            </span>
          </Link>
          <p>One Drop. One Hope. One Life.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/donation-requests">Donation requests</Link>
          <Link href="/search-donors">Find donors</Link>
          <Link href="/about">About CrimsonCare</Link>
        </div>
        <div>
          <h2>Get involved</h2>
          <Link href="/register">Become a donor</Link>
          <Link href="/funding">Support the mission</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <p>Blood donation information is not a substitute for medical advice.</p>
        <p>© CrimsonCare. All rights reserved.</p>
      </div>
    </footer>
  );
}
