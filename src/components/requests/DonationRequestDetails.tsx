"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Modal } from "@/components/ui/Modal";
import { apiGet, apiPost, getApiErrorMessage } from "@/services/api";

interface RequestDetail {
  _id: string;
  requesterName: string | null;
  requesterEmail: string | null;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  address: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  message: string;
  status: "pending" | "inprogress" | "done" | "canceled";
  donorName: string | null;
  donorEmail: string | null;
}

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
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [request, setRequest] = useState<RequestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    const controller = new AbortController();
    apiGet<RequestDetail>(`/donation-requests/${encodeURIComponent(id)}`, {
      signal: controller.signal,
    })
      .then((response) => setRequest(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [authLoading, id, router, user]);

  async function confirmDonation() {
    setConfirming(true);
    setError(null);
    try {
      await apiPost(`/donation-requests/${encodeURIComponent(id)}/confirm-donation`, {});
      const response = await apiGet<RequestDetail>(`/donation-requests/${encodeURIComponent(id)}`);
      setRequest(response.data);
      setConfirmOpen(false);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setConfirming(false);
    }
  }

  return (
    <div className="page-container page-content">
      <Link className="text-link request-back-link" href="/donation-requests">
        <span aria-hidden="true">←</span> All donation requests
      </Link>
      {(loading || authLoading) && (
        <div aria-live="polite" className="state-panel">
          <span className="loading-dot" />
          <p>Loading request details…</p>
        </div>
      )}
      {!loading && !authLoading && !user && (
        <div className="state-panel">
          <p>Sign in to view request details.</p>
          <Link href="/login">Sign in</Link>
        </div>
      )}
      {!loading && !authLoading && user && error && !request && (
        <div className="state-panel state-panel-error" role="alert">
          <p>We couldn’t load this request.</p>
          <span>{error}</span>
        </div>
      )}
      {!loading && !authLoading && request && (
        <article className="request-detail-card">
          <div className="request-detail-heading">
            <div>
              <p className="eyebrow">Donation request</p>
              <h1>{request.recipientName} needs a donor</h1>
              <p className="request-location">
                {request.recipientUpazila}, {request.recipientDistrict}
              </p>
            </div>
            <span className="blood-chip request-detail-blood">{request.bloodGroup}</span>
          </div>
          <dl className="request-detail-list">
            {request.requesterName && (
              <div>
                <dt>Requester</dt>
                <dd>
                  {request.requesterName}
                  {request.requesterEmail ? ` · ${request.requesterEmail}` : ""}
                </dd>
              </div>
            )}
            <div>
              <dt>Recipient name</dt>
              <dd>{request.recipientName}</dd>
            </div>
            <div>
              <dt>District</dt>
              <dd>{request.recipientDistrict}</dd>
            </div>
            <div>
              <dt>Upazila</dt>
              <dd>{request.recipientUpazila}</dd>
            </div>
            <div>
              <dt>Hospital</dt>
              <dd>{request.hospitalName}</dd>
            </div>
            <div>
              <dt>Full address</dt>
              <dd>{request.address}</dd>
            </div>
            <div>
              <dt>Blood group</dt>
              <dd>{request.bloodGroup}</dd>
            </div>
            <div>
              <dt>Donation date</dt>
              <dd>{formatDonationDate(request.donationDate)}</dd>
            </div>
            <div>
              <dt>Preferred time</dt>
              <dd>{request.donationTime}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className={`status-badge status-${request.status}`}>
                  {request.status}
                </span>
              </dd>
            </div>
            {request.donorName && (
              <div>
                <dt>Assigned donor</dt>
                <dd>
                  {request.donorName}
                  {request.donorEmail ? ` · ${request.donorEmail}` : ""}
                </dd>
              </div>
            )}
          </dl>
          <section className="request-detail-message">
            <h2>Request message</h2>
            <p>{request.message}</p>
          </section>
          <div className="request-detail-response">
            <p>
              Only respond if you are willing and have confirmed your eligibility with a
              qualified healthcare professional.
            </p>
            {user?.role === "donor" && request.status === "pending" && (
              <button
                className="button button-primary"
                type="button"
                onClick={() => setConfirmOpen(true)}
              >
                Donate
              </button>
            )}
            {user?.role === "donor" && request.status !== "pending" && (
              <p className="muted-text">
                {request.status === "inprogress"
                  ? "This request already has a donor."
                  : `This request is ${request.status}.`}
              </p>
            )}
            {user && user.role !== "donor" && (
              <p className="muted-text">
                Only donor accounts can respond to donation requests.
              </p>
            )}
            {error && (
              <p className="form-message form-message-error" role="alert">
                {error}
              </p>
            )}
          </div>
        </article>
      )}
      <Modal
        open={confirmOpen}
        title="Confirm your donation?"
        onClose={() => {
          if (!confirming) setConfirmOpen(false);
        }}
      >
        <form
          className="dashboard-form modal-form"
          onSubmit={(event) => {
            event.preventDefault();
            void confirmDonation();
          }}
        >
          <p className="form-message">
            Your donor details will be shared with the requester so you can coordinate,
            and the request will move to in progress.
          </p>
          <label className="field">
            <span>Donor name</span>
            <input readOnly value={user?.name ?? ""} />
          </label>
          <label className="field">
            <span>Donor email</span>
            <input readOnly type="email" value={user?.email ?? ""} />
          </label>
          <div className="modal-actions">
            <button
              className="button button-outline"
              disabled={confirming}
              type="button"
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </button>
            <button className="button button-primary" disabled={confirming} type="submit">
              {confirming ? "Confirming…" : "Confirm donation"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
