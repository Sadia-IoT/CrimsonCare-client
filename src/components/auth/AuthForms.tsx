"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LocationFields } from "@/components/forms/LocationFields";
import { betterAuthClient } from "@/lib/better-auth-client";
import { useAuth } from "./AuthProvider";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function LoginForm() {
  const router = useRouter();
  const { refreshSession } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const result = await betterAuthClient.signIn.email({ email, password });
    if (result.error) {
      setError(result.error.message ?? "Email or password is incorrect.");
      setLoading(false);
      return;
    }
    await refreshSession();
    router.push("/dashboard");
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <label className="field">
        <span>Email</span>
        <input
          autoComplete="email"
          maxLength={254}
          onChange={(event) => setEmail(event.target.value)}
          required
          type="email"
          value={email}
        />
      </label>
      <label className="field">
        <span>Password</span>
        <input
          autoComplete="current-password"
          maxLength={128}
          minLength={8}
          onChange={(event) => setPassword(event.target.value)}
          required
          type="password"
          value={password}
        />
      </label>
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      <button className="button button-primary" disabled={loading} type="submit">
        {loading ? "Signing in…" : "Sign in"}
      </button>
      <p className="auth-switch">
        New to CrimsonCare? <Link href="/register">Create a donor account</Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const { refreshSession } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    const baseUrl =
      process.env.NEXT_PUBLIC_BETTER_AUTH_URL ??
      "http://localhost:5000/api/auth/better";
    const response = await fetch(`${baseUrl}/sign-up/email`, {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password,
        image: avatarUrl || undefined,
        bloodGroup,
        district,
        upazila,
      }),
    });
    const result = (await response.json()) as {
      message?: string;
      error?: { message?: string };
      user?: unknown;
    };
    if (!response.ok) {
      setError(result.message ?? result.error?.message ?? "Account registration failed.");
      setLoading(false);
      return;
    }
    await refreshSession();
    router.push("/dashboard");
  }

  return (
    <form className="auth-form auth-form-register" onSubmit={submitRegistration}>
      <label className="field">
        <span>Full name</span>
        <input
          autoComplete="name"
          maxLength={100}
          onChange={(event) => setName(event.target.value)}
          required
          value={name}
        />
      </label>
      <label className="field">
        <span>Email</span>
        <input
          autoComplete="email"
          maxLength={254}
          onChange={(event) => setEmail(event.target.value)}
          required
          type="email"
          value={email}
        />
      </label>
      <label className="field">
        <span>Blood group</span>
        <select
          onChange={(event) => setBloodGroup(event.target.value)}
          required
          value={bloodGroup}
        >
          <option value="">Choose a blood group</option>
          {bloodGroups.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </label>
      <LocationFields
        district={district}
        onDistrictChange={setDistrict}
        onUpazilaChange={setUpazila}
        upazila={upazila}
      />
      <label className="field">
        <span>Avatar URL (optional)</span>
        <input
          maxLength={2048}
          onChange={(event) => setAvatarUrl(event.target.value)}
          placeholder="https://example.com/avatar.jpg"
          type="url"
          value={avatarUrl}
        />
      </label>
      <label className="field">
        <span>Password</span>
        <input
          autoComplete="new-password"
          maxLength={128}
          minLength={8}
          onChange={(event) => setPassword(event.target.value)}
          required
          type="password"
          value={password}
        />
      </label>
      <label className="field">
        <span>Confirm password</span>
        <input
          autoComplete="new-password"
          maxLength={128}
          minLength={8}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
          type="password"
          value={confirmPassword}
        />
      </label>
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      <button className="button button-primary" disabled={loading} type="submit">
        {loading ? "Creating account…" : "Create donor account"}
      </button>
      <p className="auth-switch">
        Already registered? <Link href="/login">Sign in</Link>
      </p>
    </form>
  );
}
