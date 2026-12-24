import Link from "next/link";

interface AuthAvailabilityProps {
  action: "sign in" | "create an account";
}

export function AuthAvailability({ action }: AuthAvailabilityProps) {
  return (
    <div className="page-container page-content">
      <section className="availability-panel">
        <p className="eyebrow">Account access</p>
        <h1>Account access is not available yet.</h1>
        <p>
          CrimsonCare is preparing its Better Auth sign-in and registration
          flow. The current account system remains unchanged, so this page
          will not ask you to enter a password or create a duplicate profile.
        </p>
        <p className="availability-action">
          You came here to {action}. Please check back after account access is
          enabled.
        </p>
        <div className="availability-actions">
          <Link className="button button-primary" href="/contact">
            Contact CrimsonCare
          </Link>
          <Link className="button button-outline" href="/">
            Return home
          </Link>
        </div>
      </section>
    </div>
  );
}
