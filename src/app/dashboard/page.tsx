"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  MonthlyRequestsChart,
  RequestStatusChart,
  type MonthlyRequestPoint,
} from "@/components/dashboard/StatsCharts";
import { Modal } from "@/components/ui/Modal";
import { apiDelete, apiGet, apiPatch, getApiErrorMessage } from "@/services/api";
import type { DonationStatus } from "@/types/api";
import { formatMinorCurrency } from "@/utils/money";

interface RecentRequest {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: DonationStatus;
  donorName?: string | null;
  donorEmail?: string | null;
}

interface DashboardStats {
  totalDonors: number;
  totalDonationRequests: number;
  totalFundingMinor: number;
  successfulFundingCount: number;
  fundingCurrency: string;
  requestsByStatus: Record<DonationStatus, number>;
  monthlyRequests: MonthlyRequestPoint[];
  recentRequests?: RecentRequest[];
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RecentRequest | null>(null);

  const loadStats = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await apiGet<DashboardStats>("/dashboard/stats", { signal });
      setStats(response.data);
      setError(null);
    } catch (reason) {
      if (!signal?.aborted) setError(getApiErrorMessage(reason));
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => void loadStats(controller.signal));
    return () => controller.abort();
  }, [loadStats]);

  async function updateStatus(requestId: string, status: "done" | "canceled") {
    setBusyId(requestId);
    setError(null);
    try {
      await apiPatch(`/donation-requests/${requestId}/status`, { status });
      await loadStats();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setBusyId(null);
    }
  }

  async function deleteRequest() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget._id);
    setError(null);
    try {
      await apiDelete(`/donation-requests/${deleteTarget._id}`);
      setDeleteTarget(null);
      await loadStats();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setBusyId(null);
    }
  }

  const isStaff = user?.role === "admin" || user?.role === "volunteer";
  const recentRequests = stats?.recentRequests ?? [];

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header">
        <p className="eyebrow">Dashboard</p>
        <h1>Welcome, {user?.name ?? "member"}.</h1>
        <p className="dashboard-page-subtitle">
          {isStaff
            ? "A quick view of the CrimsonCare community, verified funding, and recent request activity."
            : "Track the donation requests you have created and stay updated on their progress."}
        </p>
      </header>

      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}

      {loading && !stats && (
        <div aria-live="polite" className="state-panel">
          <span className="loading-dot" />
          <p>Loading dashboard…</p>
        </div>
      )}

      {stats && isStaff && (
        <>
          <div className="dashboard-stat-grid">
            <article className="dashboard-stat-card">
              <div className="dashboard-stat-top">
                <span className="dashboard-stat-icon" aria-hidden="true">
                  <svg fill="none" viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" />
                    <path
                      d="M3.5 19c.5-3.1 2.6-4.8 5.5-4.8s5 1.7 5.5 4.8M16 6.2a3 3 0 0 1 0 5.6M17.5 14.5c1.7.6 2.8 2.1 3 4.5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </span>
                <span>Total donors</span>
              </div>
              <strong>{stats.totalDonors.toLocaleString("en-US")}</strong>
              <small>Registered donor accounts</small>
            </article>
            <article className="dashboard-stat-card">
              <div className="dashboard-stat-top">
                <span className="dashboard-stat-icon" aria-hidden="true">
                  <svg fill="none" viewBox="0 0 24 24">
                    <rect
                      x="2.8"
                      y="6"
                      width="18.4"
                      height="13"
                      rx="2.4"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M2.8 10.2h18.4M6.6 15.2h4"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </span>
                <span>Total funding</span>
              </div>
              <strong>
                {formatMinorCurrency(stats.totalFundingMinor, stats.fundingCurrency)}
              </strong>
              <small>
                {stats.successfulFundingCount} verified{" "}
                {stats.successfulFundingCount === 1 ? "contribution" : "contributions"}
              </small>
            </article>
            <article className="dashboard-stat-card">
              <div className="dashboard-stat-top">
                <span className="dashboard-stat-icon" aria-hidden="true">
                  <svg fill="none" viewBox="0 0 24 24">
                    <path
                      d="M12 3.2c3.3 4.1 6 7.3 6 10.6a6 6 0 0 1-12 0c0-3.3 2.7-6.5 6-10.6Z"
                      stroke="currentColor"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M12 10v6M9 13h6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </span>
                <span>Total donation requests</span>
              </div>
              <strong>{stats.totalDonationRequests.toLocaleString("en-US")}</strong>
              <small>All statuses combined</small>
            </article>
          </div>
          <div className="dashboard-charts-grid">
            <RequestStatusChart counts={stats.requestsByStatus} />
            <MonthlyRequestsChart points={stats.monthlyRequests} />
          </div>
          <p className="dashboard-note">
            Funding figures include only payments verified by SSLCommerz. Pending,
            failed, or canceled checkouts are never counted.
          </p>
        </>
      )}

      {stats && !isStaff && recentRequests.length > 0 && (
        <section className="dashboard-section">
          <div className="dashboard-section-heading">
            <h2>Your recent requests</h2>
            <span className="muted-text">Showing up to 3 latest requests</span>
          </div>
          <div className="dashboard-table-wrap">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Recipient</th>
                  <th>Location</th>
                  <th>Date and time</th>
                  <th>Blood</th>
                  <th>Status</th>
                  <th>Assigned donor</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentRequests.map((request) => (
                  <tr key={request._id}>
                    <td>{request.recipientName}</td>
                    <td>
                      {request.recipientUpazila}, {request.recipientDistrict}
                    </td>
                    <td>
                      {new Date(request.donationDate).toLocaleDateString("en-BD")} ·{" "}
                      {request.donationTime}
                    </td>
                    <td>{request.bloodGroup}</td>
                    <td>
                      <span className={`status-badge status-${request.status}`}>
                        {request.status}
                      </span>
                    </td>
                    <td>
                      {request.status === "inprogress"
                        ? `${request.donorName ?? "Assigned donor"}${request.donorEmail ? ` · ${request.donorEmail}` : ""}`
                        : "—"}
                    </td>
                    <td>
                      <div className="table-actions">
                        <Link href={`/donation-requests/${request._id}`}>View</Link>
                        {request.status === "pending" && (
                          <>
                            <Link href={`/dashboard/edit-donation-request/${request._id}`}>
                              Edit
                            </Link>
                            <button
                              disabled={busyId === request._id}
                              type="button"
                              onClick={() => setDeleteTarget(request)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                        {request.status === "inprogress" && (
                          <>
                            <button
                              disabled={busyId === request._id}
                              type="button"
                              onClick={() => void updateStatus(request._id, "done")}
                            >
                              Done
                            </button>
                            <button
                              disabled={busyId === request._id}
                              type="button"
                              onClick={() => void updateStatus(request._id, "canceled")}
                            >
                              Canceled
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="dashboard-actions">
            <Link className="button button-outline" href="/dashboard/my-donation-requests">
              View all my requests
            </Link>
          </div>
        </section>
      )}

      {stats && !isStaff && recentRequests.length === 0 && (
        <div className="dashboard-empty">
          <p>You have not created any donation requests yet.</p>
        </div>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        title="Delete donation request?"
        onClose={() => setDeleteTarget(null)}
      >
        <p>This permanently removes the request. This action cannot be undone.</p>
        <div className="modal-actions">
          <button
            className="button button-outline"
            disabled={Boolean(busyId)}
            type="button"
            onClick={() => setDeleteTarget(null)}
          >
            Keep request
          </button>
          <button
            className="button button-primary"
            disabled={Boolean(busyId)}
            type="button"
            onClick={() => void deleteRequest()}
          >
            {busyId ? "Deleting…" : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
