import { LoginForm } from "@/components/auth/AuthForms";

export default function LoginPage() {
  return (
    <div className="page-container page-content auth-page">
      <section className="auth-panel">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to CrimsonCare</h1>
        <LoginForm />
      </section>
    </div>
  );
}
