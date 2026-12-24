import { ContactForm } from "@/components/contact/ContactForm";

export default function ContactPage() {
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();

  return (
    <div className="page-container page-content">
      <header className="page-intro">
        <p className="eyebrow">Contact</p>
        <h1>We’re here to help you find the right next step.</h1>
        <p>
          Send a question about using CrimsonCare. For urgent medical needs,
          contact local emergency services or a healthcare provider directly.
        </p>
      </header>
      <section className="contact-page-grid">
        <div className="contact-details">
          <span className="contact-overline">Reach CrimsonCare</span>
          <h2>Let’s talk.</h2>
          <p>
            Share a product question or tell us how the community experience
            can be clearer.
          </p>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
                  "Support email not configured"}
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{phone || "Support phone not configured"}</dd>
            </div>
          </dl>
          <p className="contact-disclaimer">
            CrimsonCare does not provide emergency or medical care.
          </p>
        </div>
        <div className="contact-form-panel">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
