import Link from "next/link";
import { HeroDonationEmblem } from "@/components/home/HeroDonationEmblem";
import { RequestFeed } from "@/components/home/RequestFeed";
import { SectionHeading } from "@/components/home/SectionHeading";
import { DonorSearchForm } from "@/components/search/DonorSearchForm";
import { ContactForm } from "@/components/contact/ContactForm";

const steps = [
  {
    number: "01",
    title: "Find a nearby request",
    description:
      "See the blood group, location, and timing someone has shared.",
  },
  {
    number: "02",
    title: "Connect with care",
    description:
      "Review the details and respond when you are ready and medically eligible.",
  },
  {
    number: "03",
    title: "Keep the community informed",
    description:
      "Update a request as plans change so others know what help is still needed.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="page-container hero-grid">
          <div className="hero-copy-block">
            <p className="eyebrow eyebrow-pill">
              <span className="eyebrow-mark" />
              A community that shows up
            </p>
            <h1>
              One drop.
              <br />
              <span>One hope.</span>
              <br />
              One life.
            </h1>
            <p className="hero-description">
              Blood connects us. CrimsonCare helps people find local donation
              support and gives willing donors a clear way to respond.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/register">
                Join as a donor <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-outline" href="/search-donors">
                Search donors
              </Link>
            </div>
            <p className="hero-footnote">
              Your choice to donate should always be guided by a healthcare
              professional.
            </p>
          </div>
          <HeroDonationEmblem />
        </div>
        <div aria-hidden="true" className="hero-baseline">
          <span />
        </div>
      </section>

      <section className="principles-section">
        <div className="page-container principles-grid">
          <div className="principle-item">
            <span className="principle-index">01</span>
            <div>
              <h2>Clear requests</h2>
              <p>Important details are easy to find before you respond.</p>
            </div>
          </div>
          <div className="principle-item">
            <span className="principle-index">02</span>
            <div>
              <h2>Local connection</h2>
              <p>Search by blood group and Bangladesh location.</p>
            </div>
          </div>
          <div className="principle-item">
            <span className="principle-index">03</span>
            <div>
              <h2>Respectful support</h2>
              <p>People choose when and how they are able to help.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section home-search-section" id="donor-search">
        <div className="page-container">
          <SectionHeading
            description="Search active donor profiles by blood group and a nearby Bangladesh district."
            eyebrow="Find local support"
            title="A nearby match starts with a search"
          />
          <DonorSearchForm />
        </div>
      </section>

      <section className="content-section how-section" id="how-it-works">
        <div className="page-container">
          <SectionHeading
            align="center"
            description="A simple path from a request for help to a community ready to respond."
            eyebrow="How it works"
            title="Small steps, human impact"
          />
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section requests-section">
        <div className="page-container">
          <div className="section-row">
            <SectionHeading
              description="Only currently pending requests appear here."
              eyebrow="The community board"
              title="Requests seeking a donor"
            />
            <Link className="text-link section-action" href="/donation-requests">
              View all requests <span aria-hidden="true">→</span>
            </Link>
          </div>
          <RequestFeed limit={3} />
        </div>
      </section>

      <section className="content-section impact-section">
        <div className="page-container impact-grid">
          <div aria-hidden="true" className="impact-symbol">
            <span>+</span>
          </div>
          <div className="impact-heading">
            <p className="eyebrow">Impact, grounded in care</p>
            <h2>Every response starts with a clear, current request.</h2>
          </div>
          <div className="impact-copy">
            <p>
              We focus on useful local details and honest request statuses,
              not inflated counters. Browse what people have actually shared
              and respond only when you are ready.
            </p>
            <Link className="text-link" href="/donation-requests">
              Explore current requests <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="content-section care-section">
        <div className="page-container care-grid">
          <div className="care-mark" aria-hidden="true">
            <span className="care-mark-line" />
            <span className="care-mark-drop">+</span>
          </div>
          <div className="care-copy">
            <p className="eyebrow">A thoughtful choice</p>
            <h2>Donate with care, not pressure.</h2>
            <p>
              Donation eligibility can depend on your health, recent
              procedures, medicines, and local guidance. Share only what you
              are comfortable sharing, and ask a qualified healthcare
              professional or blood bank about your personal situation.
            </p>
            <Link className="text-link" href="/about">
              Our approach to donor care <span aria-hidden="true">→</span>
            </Link>
          </div>
          <aside className="care-note">
            <span className="care-note-label">A reminder</span>
            <p>
              CrimsonCare shares community information. It does not determine
              whether a person is medically eligible to donate.
            </p>
          </aside>
        </div>
      </section>

      <section className="content-section home-contact-section" id="contact">
        <div className="page-container home-contact-grid">
          <div className="home-contact-copy">
            <p className="eyebrow">Need a hand?</p>
            <h2>Questions about using CrimsonCare?</h2>
            <p>
              Reach out for help with the platform or share feedback. Our team
              reads every message sent through this form.
            </p>
            <dl className="home-contact-details">
              <div>
                <dt>Contact number</dt>
                <dd>
                  {process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ||
                    "Support phone not configured"}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  {process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
                    "Support email not configured"}
                </dd>
              </div>
            </dl>
            <p className="home-contact-note">
              CrimsonCare does not provide emergency or medical care. For
              urgent medical needs, contact local emergency services.
            </p>
            <Link className="text-link" href="/contact">
              Open the full contact page <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="contact-form-panel">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="content-section closing-section">
        <div className="page-container closing-panel">
          <div>
            <p className="eyebrow">Start where you are</p>
            <h2>Someone nearby may be looking for your blood group.</h2>
          </div>
          <div className="closing-actions">
            <Link className="button button-light" href="/search-donors">
              Search local donors
            </Link>
            <Link className="button button-quiet-light" href="/donation-requests">
              Browse requests
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
