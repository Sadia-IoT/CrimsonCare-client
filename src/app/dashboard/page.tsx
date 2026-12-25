"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { apiGet, getApiErrorMessage } from "@/services/api";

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
    status: string;
  }>;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);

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
                      <th>Blood</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentRequests.map((request) => (
                      <tr key={request._id}>
                        <td>{request.recipientName}</td>
                        <td>{request.recipientUpazila}, {request.recipientDistrict}</td>
                        <td>{request.bloodGroup}</td>
                        <td><span className={`status-badge status-${request.status}`}>{request.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
