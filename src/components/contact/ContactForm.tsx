"use client";

import { useState, type FormEvent } from "react";

interface ContactFormProps {
  compact?: boolean;
}

export function ContactForm({ compact = false }: ContactFormProps) {
  const [message, setMessage] = useState("");
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!contactEmail) return;

    const formData = new FormData(event.currentTarget);
    const subject = String(formData.get("subject") ?? "CrimsonCare enquiry");
    const body = [
      `From: ${String(formData.get("name") ?? "")}`,
      `Reply email: ${String(formData.get("email") ?? "")}`,
      "",
      String(formData.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMessage("Your email app should open with this message ready to send.");
  }

  return (
    <form
      className={`contact-form${compact ? " contact-form-compact" : ""}`}
      onSubmit={prepareEmail}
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
        <textarea maxLength={2000} name="message" required rows={4} />
      </label>
      <button
        className="button button-primary"
        disabled={!contactEmail}
        type="submit"
      >
        {contactEmail ? "Open email to send" : "Email contact not configured"}
      </button>
      {!contactEmail && (
        <p className="form-message">
          This environment has no support email configured. Add
          NEXT_PUBLIC_CONTACT_EMAIL before enabling contact submissions.
        </p>
      )}
      {message && (
        <p aria-live="polite" className="form-message">
          {message}
        </p>
      )}
    </form>
  );
}
