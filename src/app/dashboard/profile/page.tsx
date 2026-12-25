"use client";

import { useEffect, useState, type FormEvent } from "react";
import { LocationFields } from "@/components/forms/LocationFields";
import { apiGet, apiPatch, getApiErrorMessage } from "@/services/api";

interface Profile {
  name: string;
  email: string;
  avatarUrl?: string;
  image?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
}

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiGet<Profile>("/users/me", { signal: controller.signal })
      .then((response) => setProfile(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      });
    return () => controller.abort();
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;
    setError(null);
    setMessage(null);
    try {
      const response = await apiPatch<Profile>("/users/me", {
        name: profile.name,
        avatarUrl: profile.avatarUrl ?? profile.image,
        bloodGroup: profile.bloodGroup,
        district: profile.district,
        upazila: profile.upazila,
      });
      setProfile(response.data);
      setEditing(false);
      setMessage("Profile saved.");
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    }
  }

  if (!profile) {
    return <div className="dashboard-page"><p role="status">Loading profile…</p>{error && <p role="alert">{error}</p>}</div>;
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header">
        <p className="eyebrow">Profile</p>
        <h1>My profile</h1>
      </header>
      <div className="profile-avatar-preview">
        {profile.avatarUrl || profile.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.avatarUrl ?? profile.image} alt={`${profile.name}'s avatar`} />
        ) : <span aria-label="No profile avatar">{profile.name.trim().charAt(0).toUpperCase()}</span>}
      </div>
      <form className="dashboard-form" onSubmit={save}>
        <fieldset disabled={!editing}>
          <label className="field">
            <span>Name</span>
            <input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} maxLength={100} required />
          </label>
          <label className="field">
            <span>Email</span>
            <input value={profile.email} readOnly type="email" />
          </label>
          <label className="field">
            <span>Blood group</span>
            <select value={profile.bloodGroup} onChange={(event) => setProfile({ ...profile, bloodGroup: event.target.value })} required>
              {bloodGroups.map((group) => <option key={group} value={group}>{group}</option>)}
            </select>
          </label>
          <LocationFields district={profile.district} upazila={profile.upazila} onDistrictChange={(district) => setProfile({ ...profile, district })} onUpazilaChange={(upazila) => setProfile({ ...profile, upazila })} />
          <label className="field">
            <span>Avatar URL</span>
            <input value={profile.avatarUrl ?? profile.image ?? ""} onChange={(event) => setProfile({ ...profile, avatarUrl: event.target.value })} type="url" />
          </label>
        </fieldset>
        {error && <p className="form-message form-message-error" role="alert">{error}</p>}
        {message && <p className="form-message" role="status">{message}</p>}
        {editing ? (
          <div className="dashboard-actions">
            <button className="button button-primary" type="submit">Save profile</button>
            <button className="button button-outline" type="button" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          <button className="button button-primary" type="button" onClick={() => setEditing(true)}>Edit profile</button>
        )}
      </form>
    </div>
  );
}
