"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { apiDelete, apiGet, apiPatch, getApiErrorMessage } from "@/services/api";
import { Modal } from "@/components/ui/Modal";

interface RequestRow {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: "pending" | "inprogress" | "done" | "canceled";
  donorName?: string | null;
  donorEmail?: string | null;
}

export default function AllDonationRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RequestRow | null>(null);

  const isAdmin = user?.role === "admin";

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiGet<RequestRow[]>(
        `/donation-requests/?page=${page}&limit=10${status ? `&status=${encodeURIComponent(status)}` : ""}`,
      );
      setRequests(response.data);
      setPages(response.pagination?.pages ?? 1);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => {
    queueMicrotask(() => void load());
  }, [load]);

  async function setRequestStatus(request: RequestRow, nextStatus: "done" | "canceled") {
    setBusyId(request._id);
    setError(null);
    try {
      await apiPatch(`/donation-requests/${request._id}/status`, { status: nextStatus });
      await load();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setBusyId(null);
    }
  }

  async function removeRequest() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget._id);
    setError(null);
    try {
      await apiDelete(`/donation-requests/${deleteTarget._id}`);
      setDeleteTarget(null);
      await load();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header">
        <p className="eyebrow">Request management</p>
        <h1>All donation requests</h1>
        <p className="dashboard-page-subtitle">
          {isAdmin
            ? "As an admin you can review, edit, delete, and update the lifecycle of every request."
            : "As a volunteer you can review and filter all requests, and update an in-progress request to done or canceled."}
        </p>
      </header>
      <label className="dashboard-filter field">
        <span>Status</span>
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="inprogress">In progress</option>
          <option value="done">Done</option>
          <option value="canceled">Canceled</option>
        </select>
      </label>
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      {loading ? (
        <p role="status">Loading requests…</p>
      ) : requests.length === 0 ? (
        <div className="dashboard-empty">
          <p>No donation requests found.</p>
        </div>
      ) : (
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
              {requests.map((request) => (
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
                      {isAdmin && request.status === "pending" && (
                        <Link href={`/dashboard/edit-donation-request/${request._id}`}>
                          Edit
                        </Link>
                      )}
                      {isAdmin && request.status !== "inprogress" && (
                        <button
                          disabled={busyId === request._id}
                          type="button"
                          onClick={() => setDeleteTarget(request)}
                        >
                          Delete
                        </button>
                      )}
                      {request.status === "inprogress" && (
                        <>
                          <button
                            disabled={busyId === request._id}
                            type="button"
                            onClick={() => void setRequestStatus(request, "done")}
                          >
                            Done
                          </button>
                          <button
                            disabled={busyId === request._id}
                            type="button"
                            onClick={() => void setRequestStatus(request, "canceled")}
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
      )}
      {!loading && pages > 1 && (
        <nav aria-label="Donation request pages" className="dashboard-actions">
          <button
            className="button button-outline"
            disabled={page <= 1}
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            Previous
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            className="button button-outline"
            disabled={page >= pages}
            type="button"
            onClick={() => setPage((current) => Math.min(pages, current + 1))}
          >
            Next
          </button>
        </nav>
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
            onClick={() => void removeRequest()}
          >
            {busyId ? "Deleting…" : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
