"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { LocationFields } from "@/components/forms/LocationFields";
import { betterAuthClient } from "@/lib/better-auth-client";
import { getApiErrorMessage } from "@/services/api";
import { readFileAsDataUrl, uploadAvatarFile } from "@/services/avatar";
import { useAuth } from "./AuthProvider";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const avatarAccept = "image/png,image/jpeg,image/webp";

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
    try {
      const result = await betterAuthClient.signIn.email({ email, password });
      if (result.error) {
        setError(result.error.message ?? "Email or password is incorrect.");
        return;
      }
      await refreshSession();
      router.replace("/dashboard");
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setLoading(false);
    }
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
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  async function selectAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setError(null);
    if (!file) {
      setAvatarFile(null);
      setAvatarPreview(null);
      return;
    }
    if (!avatarAccept.split(",").includes(file.type)) {
      setAvatarFile(null);
      setAvatarPreview(null);
      event.target.value = "";
      setError("Choose a PNG, JPG, or WebP image for your avatar.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setAvatarFile(null);
      setAvatarPreview(null);
      event.target.value = "";
      setError("Avatar images must be 5 MB or smaller.");
      return;
    }
    setAvatarFile(file);
    try {
      setAvatarPreview(await readFileAsDataUrl(file));
    } catch {
      setAvatarPreview(null);
    }
  }

  async function submitRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!avatarFile) {
      setError("Please choose an avatar image. An avatar is required to register.");
      return;
    }
    setLoading(true);
    try {
      setStatus("Uploading your avatar to ImageBB…");
      const image = await uploadAvatarFile(avatarFile);
      setStatus("Creating your account…");
      const payload = {
        name,
        email,
        password,
        image,
        bloodGroup,
        district,
        upazila,
      };
      const result = await betterAuthClient.signUp.email(
        payload as Parameters<typeof betterAuthClient.signUp.email>[0],
      );
      if (result.error) {
        setError(result.error.message ?? "Account registration failed.");
        return;
      }
      await refreshSession();
      router.replace("/dashboard");
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setLoading(false);
      setStatus(null);
    }
  }

  return (
    <form className="auth-form auth-form-register" onSubmit={submitRegistration}>
      <label className="field field-half">
        <span>Full name</span>
        <input
          autoComplete="name"
          maxLength={100}
          onChange={(event) => setName(event.target.value)}
          required
          value={name}
        />
      </label>
      <label className="field field-half">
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
      <label className="field field-half">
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
      <label className="field field-half">
        <span>Avatar (required)</span>
        <input
          accept={avatarAccept}
          name="avatar"
          onChange={(event) => void selectAvatar(event)}
          required
          type="file"
        />
        <small className="field-hint">
          PNG, JPG, or WebP, up to 5 MB. Uploaded to ImageBB securely by our server.
        </small>
        {avatarPreview && (
          <span className="avatar-upload-preview">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Selected avatar preview" src={avatarPreview} />
            <span>{avatarFile?.name}</span>
          </span>
        )}
      </label>
      <LocationFields
        district={district}
        onDistrictChange={setDistrict}
        onUpazilaChange={setUpazila}
        upazila={upazila}
      />
      <label className="field field-half">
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
      <label className="field field-half">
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
      {status && (
        <p aria-live="polite" className="form-message form-message-info">
          {status}
        </p>
      )}
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      <button className="button button-primary" disabled={loading} type="submit">
        {loading ? "Please wait…" : "Create donor account"}
      </button>
      <p className="auth-switch">
        Already registered? <Link href="/login">Sign in</Link>
      </p>
    </form>
  );
}
