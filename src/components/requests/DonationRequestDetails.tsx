"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiGet, getApiErrorMessage } from "@/services/api";
import type { DonationRequestDetail } from "@/types/api";
import { useAuth } from "@/components/auth/AuthProvider";
import { apiPost } from "@/services/api";

function formatDonationDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be confirmed";
  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

export function DonationRequestDetails({ id }: { id: string }) {
  const { user, loading: authLoading } = useAuth();
  const [request, setRequest] = useState<DonationRequestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  async function confirmDonation() {
    setConfirming(true);
    setError(null);
    try {
      await apiPost(`/donation-requests/${encodeURIComponent(id)}/confirm-donation`, {});
      setConfirmed(true);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setConfirming(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    apiGet<DonationRequestDetail>(
      `/donation-requests/public/${encodeURIComponent(id)}`,
      { signal: controller.signal },
    )
      .then((response) => setRequest(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  return (
    <div className="page-container page-content">
      <Link className="text-link request-back-link" href="/donation-requests">
        <span aria-hidden="true">←</span> All donation requests
      </Link>
      {loading && (
        <div aria-live="polite" className="state-panel">
          <span className="loading-dot" />
          <p>Loading request details…</p>
        </div>
      )}
      {!loading && error && (
        <div className="state-panel state-panel-error" role="alert">
          <p>We couldn’t load this request.</p>
          <span>{error}</span>
        </div>
      )}
      {!loading && !error && request && (
        <article className="request-detail-card">
          <div className="request-detail-heading">
            <div>
              <p className="eyebrow">Pending community request</p>
              <h1>{request.recipientName} needs a donor</h1>
              <p className="request-location">
                {request.recipientUpazila}, {request.recipientDistrict}
              </p>
            </div>
            <span className="blood-chip request-detail-blood">
              {request.bloodGroup}
            </span>
          </div>
          <dl className="request-detail-list">
            <div>
              <dt>Donation date</dt>
              <dd>{formatDonationDate(request.donationDate)}</dd>
            </div>
            <div>
              <dt>Preferred time</dt>
              <dd>{request.donationTime}</dd>
            </div>
            <div>
              <dt>Hospital</dt>
              <dd>{request.hospitalName}</dd>
            </div>
          </dl>
          <div className="request-detail-response">
            <p>
              Exact coordination details are shared through authenticated
              accounts. Only respond if you are willing and have confirmed
              your eligibility with a qualified healthcare professional.
            </p>
            {confirmed ? (
              <p className="form-message" role="status">Donation response confirmed. The requester can now coordinate next steps.</p>
            ) : authLoading ? (
              <button className="button button-primary" disabled type="button">Checking account…</button>
            ) : user?.role === "donor" ? (
              <button className="button button-primary" disabled={confirming} type="button" onClick={() => void confirmDonation()}>
                {confirming ? "Confirming…" : "Confirm donation"}
              </button>
            ) : (
              <Link className="button button-primary" href="/login">Sign in as a donor</Link>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
