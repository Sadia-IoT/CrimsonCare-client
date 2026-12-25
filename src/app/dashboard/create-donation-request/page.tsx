"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LocationFields } from "@/components/forms/LocationFields";
import { useAuth } from "@/components/auth/AuthProvider";
import { apiPost, getApiErrorMessage } from "@/services/api";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function CreateDonationRequestPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [recipientName, setRecipientName] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [address, setAddress] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [donationDate, setDonationDate] = useState("");
  const [donationTime, setDonationTime] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await apiPost("/donation-requests", {
        recipientName,
        recipientDistrict: district,
        recipientUpazila: upazila,
        hospitalName,
        address,
        bloodGroup,
        donationDate,
        donationTime,
        message,
      });
      router.push(
        user?.role === "admin"
          ? "/dashboard/all-blood-donation-request"
          : "/dashboard/my-donation-requests",
      );
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header"><p className="eyebrow">Donation request</p><h1>Create request</h1></header>
      <form className="dashboard-form" onSubmit={submit}>
        <div className="dashboard-form-grid">
          <label className="field"><span>Requester name</span><input readOnly value={user?.name ?? ""} /></label>
          <label className="field"><span>Requester email</span><input readOnly value={user?.email ?? ""} /></label>
          <label className="field"><span>Recipient name</span><input value={recipientName} onChange={(event) => setRecipientName(event.target.value)} maxLength={100} required /></label>
          <label className="field"><span>Hospital name</span><input value={hospitalName} onChange={(event) => setHospitalName(event.target.value)} maxLength={160} required /></label>
          <LocationFields district={district} upazila={upazila} onDistrictChange={setDistrict} onUpazilaChange={setUpazila} />
          <label className="field"><span>Full address</span><input value={address} onChange={(event) => setAddress(event.target.value)} maxLength={300} required /></label>
          <label className="field"><span>Blood group</span><select value={bloodGroup} onChange={(event) => setBloodGroup(event.target.value)} required><option value="">Choose blood group</option>{bloodGroups.map((group) => <option key={group}>{group}</option>)}</select></label>
          <label className="field"><span>Donation date</span><input type="date" value={donationDate} onChange={(event) => setDonationDate(event.target.value)} required /></label>
          <label className="field"><span>Donation time</span><input value={donationTime} onChange={(event) => setDonationTime(event.target.value)} maxLength={40} placeholder="e.g. 10:30 AM" required /></label>
          <label className="field field-full"><span>Detailed message</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={2000} rows={5} required /></label>
        </div>
        {error && <p className="form-message form-message-error" role="alert">{error}</p>}
        <button className="button button-primary" disabled={saving} type="submit">{saving ? "Creating…" : "Create request"}</button>
      </form>
    </div>
  );
}
