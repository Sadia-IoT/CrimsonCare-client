"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiGet, getApiErrorMessage } from "@/services/api";
import type { ApiEnvelope, DonationRequestSummary } from "@/types/api";

interface RequestFeedProps {
  limit?: number;
  loadMore?: boolean;
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be confirmed";
  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

export function RequestFeed({ limit = 3, loadMore = false }: RequestFeedProps) {
  const [requests, setRequests] = useState<DonationRequestSummary[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiGet<DonationRequestSummary[]>(
      `/donation-requests/public?page=1&limit=${limit}`,
      { signal: controller.signal },
    )
      .then((response) => {
        setRequests(response.data);
        setPages(response.pagination?.pages ?? 1);
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [limit]);

  async function showMore() {
    const nextPage = page + 1;
    setLoadingMore(true);
    setError(null);
    try {
      const response: ApiEnvelope<DonationRequestSummary[]> = await apiGet(
        `/donation-requests/public?page=${nextPage}&limit=${limit}`,
      );
      setRequests((current) => [...current, ...response.data]);
      setPage(nextPage);
      setPages(response.pagination?.pages ?? nextPage);
    } catch (reason) {
      setError(getApiErrorMessage(reason));
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <div className="request-feed">
      {loading && (
        <div aria-live="polite" className="state-panel">
          <span className="loading-dot" />
          <p>Checking for open requests…</p>
        </div>
      )}
      {!loading && error && (
        <div className="state-panel state-panel-error" role="alert">
          <p>We couldn’t load current requests.</p>
          <span>{error}</span>
        </div>
      )}
      {!loading && !error && requests.length === 0 && (
        <div className="state-panel">
          <p>No open requests right now.</p>
          <span>Check back soon, or search for donors in your area.</span>
        </div>
      )}
      {requests.length > 0 && (
        <div className="request-grid">
          {requests.map((request) => (
            <article className="request-card" key={request._id}>
              <div className="request-card-top">
                <span className="blood-chip">{request.bloodGroup}</span>
                <span className="status-dot-label">
                  <span className="status-dot" />
                  Open request
                </span>
              </div>
              <h3>{request.recipientName}</h3>
              <p className="request-location">
                {request.recipientUpazila}, {request.recipientDistrict}
              </p>
              <div className="request-meta">
                <span>{formatDate(request.donationDate)}</span>
                <span>{request.donationTime}</span>
              </div>
              <Link
                className="text-link"
                href={`/donation-requests/${request._id}`}
              >
                View request <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      )}
      {loadMore && !loading && !error && page < pages && (
        <button
          className="button button-outline load-more"
          disabled={loadingMore}
          onClick={showMore}
          type="button"
        >
          {loadingMore ? "Loading…" : "Load more requests"}
        </button>
      )}
      {error && requests.length > 0 && (
        <p className="form-message form-message-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
