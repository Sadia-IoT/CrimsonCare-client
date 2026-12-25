import { RegisterForm } from "@/components/auth/AuthForms";

export default function RegisterPage() {
  return (
    <div className="page-container page-content auth-page">
      <section className="auth-panel auth-panel-register">
        <p className="eyebrow">Join the community</p>
        <h1>Create a donor account</h1>
        <RegisterForm />
      </section>
    </div>
  );
}
