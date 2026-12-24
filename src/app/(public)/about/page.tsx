import Link from "next/link";
import { SectionHeading } from "@/components/home/SectionHeading";

export default function AboutPage() {
  return (
    <div className="page-container page-content">
      <header className="page-intro">
        <p className="eyebrow">About CrimsonCare</p>
        <h1>Make it easier to show up for one another.</h1>
        <p>
          CrimsonCare is a community platform for sharing blood donation
          requests and helping willing donors find relevant local information.
        </p>
      </header>
      <section className="about-story">
        <SectionHeading
          eyebrow="Our purpose"
          title="A clear connection, with people at the center"
        />
        <p>
          When someone needs blood, the next step should be understandable.
          CrimsonCare brings requests, donor search, and status updates into one
          place so communities can coordinate with care.
        </p>
      </section>
      <section className="about-values">
        <article>
          <span className="value-index">01 / Clarity</span>
          <h2>Useful details, not noise.</h2>
          <p>
            Requests focus on the information people need to understand where
            and when support is being requested.
          </p>
        </article>
        <article>
          <span className="value-index">02 / Choice</span>
          <h2>Help is always voluntary.</h2>
          <p>
            Donors decide whether they can respond. The platform should never
            create pressure or promise an outcome.
          </p>
        </article>
        <article>
          <span className="value-index">03 / Care</span>
          <h2>Health guidance belongs with professionals.</h2>
          <p>
            A donor search or request is not a medical assessment. Personal
            eligibility questions belong with a qualified provider.
          </p>
        </article>
      </section>
      <section className="about-cta">
        <div>
          <p className="eyebrow">Be part of the network</p>
          <h2>One Drop. One Hope. One Life.</h2>
        </div>
        <div className="hero-actions">
          <Link className="button button-primary" href="/register">
            Join the community
          </Link>
          <Link className="button button-outline" href="/search-donors">
            Search donors
          </Link>
        </div>
      </section>
    </div>
  );
}
