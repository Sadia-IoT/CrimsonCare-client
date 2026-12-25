"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { LocationFields } from "@/components/forms/LocationFields";
import { apiGet, apiPatch, getApiErrorMessage } from "@/services/api";
import { readFileAsDataUrl, uploadAvatarFile } from "@/services/avatar";

interface Profile {
  name: string;
  email: string;
  avatarUrl?: string | null;
  image?: string | null;
  bloodGroup: string;
  district: string;
  upazila: string;
}

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const avatarAccept = "image/png,image/jpeg,image/webp";

function initialProfile(profile: Profile): Profile {
  return { ...profile, avatarUrl: profile.avatarUrl ?? profile.image ?? null };
}

export default function ProfilePage() {
  const { refreshSession } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [draft, setDraft] = useState<Profile | null>(null);
  const [editing, setEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiGet<Profile>("/users/me", { signal: controller.signal })
      .then((response) => {
        const loaded = initialProfile(response.data);
        setProfile(loaded);
        setDraft(loaded);
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setLoadError(getApiErrorMessage(reason));
      });
    return () => controller.abort();
  }, []);

  function startEditing() {
    if (!profile) return;
    setDraft({ ...profile });
    setAvatarFile(null);
    setAvatarPreview(null);
    setError(null);
    setMessage(null);
    setEditing(true);
  }

  function cancelEditing() {
    setDraft(profile ? { ...profile } : null);
    setAvatarFile(null);
    setAvatarPreview(null);
    setError(null);
    setEditing(false);
  }

  async function selectAvatar(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setError(null);
    if (!file) {
      setAvatarFile(null);
      setAvatarPreview(null);
      return;
    }
    if (!avatarAccept.split(",").includes(file.type)) {
      setError("Choose a PNG, JPG, or WebP image for your avatar.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Avatar images must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }
    setAvatarFile(file);
    try {
      setAvatarPreview(await readFileAsDataUrl(file));
    } catch {
      setAvatarPreview(null);
      setError("The selected image could not be read.");
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft || !profile) return;
    setError(null);
    setMessage(null);
    setSaving(true);
    try {
      const payload: Record<string, string> = {
        name: draft.name,
        bloodGroup: draft.bloodGroup,
        district: draft.district,
        upazila: draft.upazila,
      };
      if (avatarFile) {
        setMessage("Uploading avatar to ImageBB…");
        payload.avatarUrl = await uploadAvatarFile(avatarFile);
      }
      const response = await apiPatch<Profile>("/users/me", payload);
      const saved = initialProfile(response.data);
      setProfile(saved);
      setDraft(saved);
      setAvatarFile(null);
      setAvatarPreview(null);
      setEditing(false);
      setMessage("Profile saved.");
      await refreshSession();
    } catch (reason) {
      setMessage(null);
      setError(getApiErrorMessage(reason));
    } finally {
      setSaving(false);
    }
  }

  if (!profile || !draft) {
    return (
      <div className="dashboard-page">
        <p role="status">Loading profile…</p>
        {loadError && (
          <p className="form-message form-message-error" role="alert">
            {loadError}
          </p>
        )}
      </div>
    );
  }

  const visibleAvatar = editing
    ? avatarPreview ?? draft.avatarUrl ?? draft.image
    : profile.avatarUrl ?? profile.image;

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header dashboard-page-header-row">
        <div>
          <p className="eyebrow">Profile</p>
          <h1>My profile</h1>
        </div>
        {!editing && (
          <button className="button button-primary" type="button" onClick={startEditing}>
            Edit profile
          </button>
        )}
      </header>
      <div className="profile-avatar-preview">
        {visibleAvatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={visibleAvatar} alt={`${profile.name}'s avatar`} />
        ) : (
          <span aria-label="No profile avatar">
            {profile.name.trim().charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <form className="dashboard-form" onSubmit={save}>
        <fieldset disabled={!editing || saving}>
          <label className="field">
            <span>Name</span>
            <input
              maxLength={100}
              onChange={(event) => setDraft({ ...draft, name: event.target.value })}
              required
              value={draft.name}
            />
          </label>
          <label className="field">
            <span>Email (cannot be changed)</span>
            <input
              aria-readonly="true"
              className="read-only-field"
              readOnly
              type="email"
              value={draft.email}
            />
          </label>
          <label className="field">
            <span>Blood group</span>
            <select
              onChange={(event) => setDraft({ ...draft, bloodGroup: event.target.value })}
              required
              value={draft.bloodGroup}
            >
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </label>
          <LocationFields
            district={draft.district}
            onDistrictChange={(district) => setDraft({ ...draft, district })}
            onUpazilaChange={(upazila) => setDraft({ ...draft, upazila })}
            upazila={draft.upazila}
          />
          <label className="field field-full">
            <span>Change avatar (optional)</span>
            <input
              accept={avatarAccept}
              onChange={(event) => void selectAvatar(event)}
              type="file"
            />
            <small className="field-hint">
              PNG, JPG, or WebP, up to 5 MB. The new image is uploaded to ImageBB when you save.
            </small>
          </label>
        </fieldset>
        {error && (
          <p className="form-message form-message-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}
        {editing && (
          <div className="dashboard-actions">
            <button className="button button-primary" disabled={saving} type="submit">
              {saving ? "Saving…" : "Save profile"}
            </button>
            <button
              className="button button-outline"
              disabled={saving}
              onClick={cancelEditing}
              type="button"
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
