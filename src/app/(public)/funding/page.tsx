import Link from "next/link";

export default function FundingPage() {
  return (
    <div className="page-container page-content">
      <header className="page-intro">
        <p className="eyebrow">Support the mission</p>
        <h1>Funding is not available in this environment.</h1>
        <p>
          CrimsonCare will accept contributions only through a verified
          payment provider. Checkout and payment confirmation have not been
          configured, and no payment can be made from this page.
        </p>
      </header>
      <section className="availability-panel funding-availability">
        <h2>Payments are safely disabled for now.</h2>
        <p>
          A payment flow will appear here after the provider integration,
          server-side verification, and owner-supplied credentials are ready.
          Successful payments will be counted only after verification.
        </p>
        <Link className="button button-outline" href="/contact">
          Ask about supporting CrimsonCare
        </Link>
      </section>
    </div>
  );
}
