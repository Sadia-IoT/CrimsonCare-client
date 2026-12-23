import { PublicHeader } from "@/components/layout/PublicHeader";

export default function Home() {
  return (
    <>
      <PublicHeader />
      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">One donation can save lives</p>
            <h1>Give blood. Give hope.</h1>
            <p className="hero-copy">
              Connect with verified blood donation requests and help someone
              in need.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/register">
                Join as a donor
              </a>
              <a className="button button-secondary" href="/search-donors">
                Search donors
              </a>
            </div>
          </div>
        </section>
        <section className="intro-section" aria-labelledby="mission-title">
          <p className="eyebrow">CrimsonCare</p>
          <h2 id="mission-title">A simpler way to find blood support</h2>
          <p>
            Browse urgent requests, connect with eligible donors, and manage
            every step of the donation process in one place.
          </p>
        </section>
      </main>
    </>
  );
}
