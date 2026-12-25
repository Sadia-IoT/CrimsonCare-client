"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Modal } from "@/components/ui/Modal";
import { apiDelete, apiGet, apiPatch, getApiErrorMessage } from "@/services/api";

interface DashboardStats {
  totalDonors: number;
  totalDonationRequests: number;
  totalFunding: number;
  successfulFundingCount: number;
  recentRequests?: Array<{
    _id: string;
    recipientName: string;
    recipientDistrict: string;
    recipientUpazila: string;
    bloodGroup: string;
    donationDate: string;
    donationTime: string;
    status: string;
    donorName?: string | null;
    donorEmail?: string | null;
  }>;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<NonNullable<DashboardStats["recentRequests"]>[number] | null>(null);

  async function updateStatus(requestId: string, status: "done" | "canceled") {
    try {
      await apiPatch(`/donation-requests/${requestId}/status`, { status });
      const response = await apiGet<DashboardStats>("/dashboard/stats");
      setStats(response.data);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    }
  }

  async function deleteRequest() {
    if (!deleteTarget) return;
    try {
      await apiDelete(`/donation-requests/${deleteTarget._id}`);
      setDeleteTarget(null);
      const response = await apiGet<DashboardStats>("/dashboard/stats");
      setStats(response.data);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    apiGet<DashboardStats>("/dashboard/stats", { signal: controller.signal })
      .then((response) => setStats(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header">
        <p className="eyebrow">Dashboard</p>
        <h1>Welcome, {user?.name ?? "member"}.</h1>
      </header>
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      {stats && (
        <>
          <div className="dashboard-stat-grid">
            {user?.role !== "volunteer" && (
              <article className="dashboard-stat-card">
                <span>Total donors</span>
                <strong>{stats.totalDonors}</strong>
              </article>
            )}
            <article className="dashboard-stat-card">
              <span>Donation requests</span>
              <strong>{stats.totalDonationRequests}</strong>
            </article>
            {(user?.role === "admin" || user?.role === "volunteer") && (
              <article className="dashboard-stat-card">
                <span>Verified funding</span>
                <strong>{stats.totalFunding}</strong>
              </article>
            )}
          </div>
          {stats.recentRequests && stats.recentRequests.length > 0 && (
            <section className="dashboard-section">
              <div className="dashboard-section-heading">
                <h2>Recent requests</h2>
                <Link className="text-link" href="/dashboard/my-donation-requests">
                  View all
                </Link>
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
                    {stats.recentRequests.map((request) => (
                      <tr key={request._id}>
                        <td>{request.recipientName}</td>
                        <td>{request.recipientUpazila}, {request.recipientDistrict}</td>
                        <td>{new Date(request.donationDate).toLocaleDateString("en-BD")} · {request.donationTime}</td>
                        <td>{request.bloodGroup}</td>
                        <td><span className={`status-badge status-${request.status}`}>{request.status}</span></td>
                        <td>{request.status === "inprogress" ? `${request.donorName ?? "Assigned donor"}${request.donorEmail ? ` · ${request.donorEmail}` : ""}` : "—"}</td>
                        <td>
                          <div className="table-actions">
                            <Link href={`/donation-requests/${request._id}`}>View</Link>
                            {request.status === "pending" && <Link href={`/dashboard/edit-donation-request/${request._id}`}>Edit</Link>}
                            {request.status === "inprogress" && <><button type="button" onClick={() => void updateStatus(request._id, "done")}>Done</button><button type="button" onClick={() => void updateStatus(request._id, "canceled")}>Canceled</button></>}
                            {request.status === "pending" && <button type="button" onClick={() => setDeleteTarget(request)}>Delete</button>}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
      <Modal open={Boolean(deleteTarget)} title="Delete donation request?" onClose={() => setDeleteTarget(null)}>
        <p>This permanently removes the request.</p>
        <div className="modal-actions"><button className="button button-outline" type="button" onClick={() => setDeleteTarget(null)}>Cancel</button><button className="button button-primary" type="button" onClick={() => void deleteRequest()}>Delete</button></div>
      </Modal>
    </div>
  );
}
