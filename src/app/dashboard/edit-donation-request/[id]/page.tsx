"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { apiGet, apiPatch, getApiErrorMessage } from "@/services/api";
import { useAuth } from "@/components/auth/AuthProvider";

interface RequestEditRow {
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  address: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  message: string;
  status: string;
}

function EditDonationRequestContent() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [request, setRequest] = useState<RequestEditRow | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiGet<RequestEditRow>(`/donation-requests/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then((response) => setRequest(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      });
    return () => controller.abort();
  }, [id]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!request) return;
    setError(null);
    try {
      await apiPatch(`/donation-requests/${encodeURIComponent(id)}`, {
        recipientName: request.recipientName,
        recipientDistrict: request.recipientDistrict,
        recipientUpazila: request.recipientUpazila,
        hospitalName: request.hospitalName,
        address: request.address,
        bloodGroup: request.bloodGroup,
        donationDate: request.donationDate,
        donationTime: request.donationTime,
        message: request.message,
      });
      router.push(user?.role === "admin" ? "/dashboard/all-blood-donation-request" : "/dashboard/my-donation-requests");
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    }
  }

  if (!request) return <div className="dashboard-page"><p role="status">Loading request…</p>{error && <p role="alert">{error}</p>}</div>;

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header"><p className="eyebrow">Request management</p><h1>Edit request</h1></header>
      <form className="dashboard-form" onSubmit={submit}>
        <div className="dashboard-form-grid">
          <label className="field"><span>Recipient name</span><input value={request.recipientName} maxLength={100} onChange={(event) => setRequest({ ...request, recipientName: event.target.value })} required /></label>
          <label className="field"><span>District</span><input value={request.recipientDistrict} maxLength={100} onChange={(event) => setRequest({ ...request, recipientDistrict: event.target.value })} required /></label>
          <label className="field"><span>Upazila</span><input value={request.recipientUpazila} maxLength={100} onChange={(event) => setRequest({ ...request, recipientUpazila: event.target.value })} required /></label>
          <label className="field"><span>Hospital</span><input value={request.hospitalName} maxLength={160} onChange={(event) => setRequest({ ...request, hospitalName: event.target.value })} required /></label>
          <label className="field field-full"><span>Address</span><input value={request.address} maxLength={300} onChange={(event) => setRequest({ ...request, address: event.target.value })} required /></label>
          <label className="field"><span>Blood group</span><input value={request.bloodGroup} readOnly /></label>
          <label className="field"><span>Donation date</span><input type="date" value={typeof request.donationDate === "string" ? request.donationDate.slice(0, 10) : ""} onChange={(event) => setRequest({ ...request, donationDate: event.target.value })} required /></label>
          <label className="field"><span>Donation time</span><input value={request.donationTime} maxLength={40} onChange={(event) => setRequest({ ...request, donationTime: event.target.value })} required /></label>
          <label className="field field-full"><span>Message</span><textarea value={request.message} maxLength={2000} rows={5} onChange={(event) => setRequest({ ...request, message: event.target.value })} required /></label>
        </div>
        {error && <p className="form-message form-message-error" role="alert">{error}</p>}
        <button className="button button-primary" type="submit">Save changes</button>
      </form>
    </div>
  );
}

export default function EditDonationRequestPage() {
  return (
    <Suspense fallback={<div className="dashboard-page"><p role="status">Loading request…</p></div>}>
      <EditDonationRequestContent />
    </Suspense>
  );
}
