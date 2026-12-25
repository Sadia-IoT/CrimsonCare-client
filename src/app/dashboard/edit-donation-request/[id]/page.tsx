"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { LocationFields } from "@/components/forms/LocationFields";
import { apiGet, apiPatch, getApiErrorMessage } from "@/services/api";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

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
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiGet<RequestEditRow>(`/donation-requests/${encodeURIComponent(id)}`, {
      signal: controller.signal,
    })
      .then((response) => setRequest(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      });
    return () => controller.abort();
  }, [id]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!request) return;
    setSaving(true);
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

  if (!request) {
    return (
      <div className="dashboard-page">
        <p role="status">Loading request…</p>
        {error && (
          <p className="form-message form-message-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  const editable = request.status === "pending";

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header">
        <p className="eyebrow">Request management</p>
        <h1>Edit request</h1>
        <p className="dashboard-page-subtitle">
          Only pending requests can be edited. Once a donor responds, the request is
          in progress and its details are locked.
        </p>
      </header>
      {!editable && (
        <p className="form-message form-message-error" role="alert">
          This request is {request.status} and can no longer be edited.
        </p>
      )}
      <form className="dashboard-form" onSubmit={submit}>
        <div className="dashboard-form-grid">
          <label className="field">
            <span>Recipient name</span>
            <input
              maxLength={100}
              onChange={(event) =>
                setRequest({ ...request, recipientName: event.target.value })
              }
              required
              value={request.recipientName}
            />
          </label>
          <label className="field">
            <span>Hospital name</span>
            <input
              maxLength={160}
              onChange={(event) =>
                setRequest({ ...request, hospitalName: event.target.value })
              }
              required
              value={request.hospitalName}
            />
          </label>
          <label className="field">
            <span>Blood group</span>
            <select
              onChange={(event) =>
                setRequest({ ...request, bloodGroup: event.target.value })
              }
              required
              value={request.bloodGroup}
            >
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </label>
          <LocationFields
            district={request.recipientDistrict}
            onDistrictChange={(district) =>
              setRequest({ ...request, recipientDistrict: district })
            }
            onUpazilaChange={(upazila) => setRequest({ ...request, recipientUpazila: upazila })}
            upazila={request.recipientUpazila}
          />
          <label className="field">
            <span>Full address</span>
            <input
              maxLength={300}
              onChange={(event) => setRequest({ ...request, address: event.target.value })}
              required
              value={request.address}
            />
          </label>
          <label className="field">
            <span>Donation date</span>
            <input
              onChange={(event) =>
                setRequest({ ...request, donationDate: event.target.value })
              }
              required
              type="date"
              value={typeof request.donationDate === "string" ? request.donationDate.slice(0, 10) : ""}
            />
          </label>
          <label className="field">
            <span>Donation time</span>
            <input
              maxLength={40}
              onChange={(event) =>
                setRequest({ ...request, donationTime: event.target.value })
              }
              required
              value={request.donationTime}
            />
          </label>
          <label className="field field-full">
            <span>Detailed message</span>
            <textarea
              maxLength={2000}
              onChange={(event) => setRequest({ ...request, message: event.target.value })}
              required
              rows={5}
              value={request.message}
            />
          </label>
        </div>
        {error && (
          <p className="form-message form-message-error" role="alert">
            {error}
          </p>
        )}
        <div className="dashboard-actions">
          <button
            className="button button-primary"
            disabled={!editable || saving}
            type="submit"
          >
            {saving ? "Saving…" : "Update donation request"}
          </button>
          <button
            className="button button-outline"
            type="button"
            onClick={() =>
              router.push(
                user?.role === "admin"
                  ? "/dashboard/all-blood-donation-request"
                  : "/dashboard/my-donation-requests",
              )
            }
          >
            Back
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EditDonationRequestPage() {
  return (
    <Suspense
      fallback={
        <div className="dashboard-page">
          <p role="status">Loading request…</p>
        </div>
      }
    >
      <EditDonationRequestContent />
    </Suspense>
  );
}
