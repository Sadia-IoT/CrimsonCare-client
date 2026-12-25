"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { apiDelete, apiGet, apiPatch, getApiErrorMessage } from "@/services/api";

interface RequestRow {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: "pending" | "inprogress" | "done" | "canceled";
  donorName?: string;
  donorEmail?: string;
}

export default function MyDonationRequestsPage() {
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RequestRow | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiGet<RequestRow[]>(
        `/donation-requests/mine?page=${page}&limit=10${status ? `&status=${encodeURIComponent(status)}` : ""}`,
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

  async function updateLifecycle(request: RequestRow, nextStatus: "done" | "canceled") {
    setError(null);
    try {
      await apiPatch(`/donation-requests/${request._id}/status`, { status: nextStatus });
      await load();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    }
  }

  async function deleteRequest() {
    if (!deleteTarget) return;
    try {
      await apiDelete(`/donation-requests/${deleteTarget._id}`);
      setDeleteTarget(null);
      await load();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    }
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-page-header dashboard-page-header-row">
        <div><p className="eyebrow">Requests</p><h1>My donation requests</h1></div>
        <Link className="button button-primary" href="/dashboard/create-donation-request">Create request</Link>
      </header>
      <label className="dashboard-filter field"><span>Status</span><select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}><option value="">All statuses</option><option value="pending">Pending</option><option value="inprogress">In progress</option><option value="done">Done</option><option value="canceled">Canceled</option></select></label>
      {error && <p className="form-message form-message-error" role="alert">{error}</p>}
      {loading ? <p role="status">Loading requests…</p> : requests.length === 0 ? <div className="dashboard-empty"><p>No donation requests found.</p></div> : (
        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead><tr><th>Recipient</th><th>Location</th><th>Date/time</th><th>Blood</th><th>Status</th><th>Assigned donor</th><th>Actions</th></tr></thead>
            <tbody>{requests.map((request) => (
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
                    {request.status !== "inprogress" && request.status !== "done" && request.status !== "canceled" && <button type="button" onClick={() => setDeleteTarget(request)}>Delete</button>}
                    {request.status === "inprogress" && (
                      <>
                        <button type="button" onClick={() => void updateLifecycle(request, "done")}>Done</button>
                        <button type="button" onClick={() => void updateLifecycle(request, "canceled")}>Canceled</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {!loading && pages > 1 && <nav aria-label="Donation request pages" className="dashboard-actions"><button className="button button-outline" type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>Previous</button><span>Page {page} of {pages}</span><button className="button button-outline" type="button" disabled={page >= pages} onClick={() => setPage((current) => current + 1)}>Next</button></nav>}
      <Modal open={Boolean(deleteTarget)} title="Delete donation request?" onClose={() => setDeleteTarget(null)}>
        <p>This permanently removes the request.</p>
        <div className="modal-actions"><button className="button button-outline" type="button" onClick={() => setDeleteTarget(null)}>Cancel</button><button className="button button-primary" type="button" onClick={() => void deleteRequest()}>Delete</button></div>
      </Modal>
    </div>
  );
}
