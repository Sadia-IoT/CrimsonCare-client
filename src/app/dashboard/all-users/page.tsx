"use client";

import { useCallback, useEffect, useState } from "react";
import { apiGet, apiPatch, getApiErrorMessage } from "@/services/api";

interface UserRow {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  image?: string;
  role: "admin" | "donor" | "volunteer";
  status: "active" | "blocked";
}

export default function AllUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiGet<UserRow[]>(
        `/users?page=${page}&limit=10${status ? `&status=${encodeURIComponent(status)}` : ""}`,
      );
      setUsers(response.data);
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

  async function changeStatus(user: UserRow) {
    setBusyId(user._id);
    setError(null);
    try {
      await apiPatch(`/users/${user._id}/status`, {
        status: user.status === "active" ? "blocked" : "active",
      });
      await load();
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setBusyId(null);
    }
  }

  async function changeRole(user: UserRow, role: "volunteer" | "admin") {
    setBusyId(user._id);
    setError(null);
    try {
      await apiPatch(`/users/${user._id}/role`, { role });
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
        <p className="eyebrow">User management</p>
        <h1>All users</h1>
        <p className="dashboard-page-subtitle">
          Block or unblock accounts and promote donors to volunteers or admins.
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
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </label>
      {error && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
      {loading ? (
        <p role="status">Loading users…</p>
      ) : users.length === 0 ? (
        <div className="dashboard-empty">
          <p>No users found.</p>
        </div>
      ) : (
        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Avatar</th>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <span className="nav-user-avatar" aria-label={`${user.name} avatar`}>
                      {user.avatarUrl || user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.avatarUrl ?? user.image ?? undefined} alt="" />
                      ) : (
                        user.name.trim().charAt(0).toUpperCase()
                      )}
                    </span>
                  </td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`status-badge status-${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        disabled={busyId === user._id}
                        type="button"
                        onClick={() => void changeStatus(user)}
                      >
                        {user.status === "active" ? "Block" : "Unblock"}
                      </button>
                      {user.role === "donor" && (
                        <button
                          disabled={busyId === user._id}
                          type="button"
                          onClick={() => void changeRole(user, "volunteer")}
                        >
                          Make volunteer
                        </button>
                      )}
                      {user.role !== "admin" && (
                        <button
                          disabled={busyId === user._id}
                          type="button"
                          onClick={() => void changeRole(user, "admin")}
                        >
                          Make admin
                        </button>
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
        <nav aria-label="User pages" className="dashboard-actions">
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
    </div>
  );
}
