"use client";

import { useState, type FormEvent } from "react";
import { apiPost, getApiErrorMessage } from "@/services/api";

interface ContactFormProps {
  compact?: boolean;
}

export function ContactForm({ compact = false }: ContactFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await apiPost<{ _id: string; createdAt: string }>("/contact", {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        subject: String(formData.get("subject") ?? ""),
        message: String(formData.get("message") ?? ""),
      });
      form.reset();
      setSuccess(
        response.message ??
          "Thanks — your message has been received by the CrimsonCare team.",
      );
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className={`contact-form${compact ? " contact-form-compact" : ""}`}
      onSubmit={submitMessage}
    >
      <label className="field">
        <span>Your name</span>
        <input autoComplete="name" maxLength={100} name="name" required />
      </label>
      <label className="field">
        <span>Your email</span>
        <input
          autoComplete="email"
          maxLength={254}
          name="email"
          required
          type="email"
        />
      </label>
      <label className="field">
        <span>Subject</span>
        <input maxLength={120} name="subject" required />
      </label>
      <label className="field">
        <span>How can we help?</span>
        <textarea
          maxLength={2000}
          minLength={10}
          name="message"
          required
          rows={4}
        />
      </label>
      <button className="button button-primary" disabled={submitting} type="submit">
        {submitting ? "Sending…" : "Send message"}
      </button>
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p aria-live="polite" className="form-message form-message-success" role="status">
          {success}
        </p>
      )}
      <p className="form-message">
        Your message is stored securely for the CrimsonCare team. For urgent
        medical needs, contact local emergency services instead.
      </p>
    </form>
  );
}
