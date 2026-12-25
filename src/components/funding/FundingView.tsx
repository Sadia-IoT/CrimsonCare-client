"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { Modal } from "@/components/ui/Modal";
import { apiGet, apiPost, getApiErrorMessage } from "@/services/api";
import type { FundingRow } from "@/types/api";
import { formatMinorCurrency, parseMajorAmountToMinor } from "@/utils/money";

interface FundingSummary {
  totalMinor: number;
  count: number;
  currency: string;
}

interface CheckoutResponse {
  transactionId: string;
  gatewayUrl: string;
  amountMinor: number;
  currency: string;
}

type Notice = { tone: "success" | "error"; text: string } | null;

const PAGE_SIZE = 8;
const presets = [500, 1000, 2500];
const MIN_MAJOR = 1;
const MAX_MAJOR = 1_000_000;

function formatFundingDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

export function FundingView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const [rows, setRows] = useState<FundingRow[]>([]);
  const [summary, setSummary] = useState<FundingSummary>({
    totalMinor: 0,
    count: 0,
    currency: "BDT",
  });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  // Read the provider redirect result once on mount. The query string is then
  // cleared by the effect below so refreshing does not repeat a stale message.
  const [notice, setNotice] = useState<Notice>(() => {
    const payment = searchParams.get("payment");
    if (payment === "success") {
      return {
        tone: "success",
        text: "Thank you! Your payment was received. Verified contributions appear in the list below.",
      };
    }
    if (payment === "failed") {
      return {
        tone: "error",
        text: "The payment was not completed. No contribution was recorded, and you can try again whenever you are ready.",
      };
    }
    if (payment === "canceled") {
      return {
        tone: "error",
        text: "Checkout was canceled before payment. No contribution was recorded.",
      };
    }
    return null;
  });

  const [giveOpen, setGiveOpen] = useState(false);
  const [amountInput, setAmountInput] = useState("500");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get("payment")) {
      window.history.replaceState(null, "", "/funding");
    }
  }, [searchParams]);

  useEffect(() => {
    if (!authLoading && !user) router.replace("/login");
  }, [authLoading, router, user]);

  const loadFunding = useCallback(
    async (signal?: AbortSignal) => {
      setListLoading(true);
      setListError(null);
      try {
        const response = await apiGet<FundingRow[]>(
          `/fundings?page=${page}&limit=${PAGE_SIZE}`,
          { signal },
        );
        setRows(response.data);
        setPages(response.pagination?.pages ?? 1);
        if (response.summary) {
          setSummary(response.summary);
        }
      } catch (reason) {
        if (!signal?.aborted) setListError(getApiErrorMessage(reason));
      } finally {
        if (!signal?.aborted) setListLoading(false);
      }
    },
    [page],
  );

  useEffect(() => {
    if (!user) return;
    const controller = new AbortController();
    queueMicrotask(() => void loadFunding(controller.signal));
    return () => controller.abort();
  }, [loadFunding, user]);

  function openGiveModal() {
    setAmountInput("500");
    setCheckoutError(null);
    setGiveOpen(true);
  }

  async function startCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCheckoutError(null);
    const amountMajor = Number(amountInput);
    if (!Number.isFinite(amountMajor) || amountMajor < MIN_MAJOR || amountMajor > MAX_MAJOR) {
      setCheckoutError(
        `Enter an amount between ${MIN_MAJOR} and ${MAX_MAJOR.toLocaleString("en-US")} BDT.`,
      );
      return;
    }
    const amountMinor = parseMajorAmountToMinor(amountInput);
    if (amountMinor === null || amountMinor < 100) {
      setCheckoutError("Enter a valid amount with up to two decimal places.");
      return;
    }
    setCheckoutLoading(true);
    try {
      const response = await apiPost<CheckoutResponse>("/fundings", { amountMinor });
      // Hand off to the provider-hosted checkout. Nothing is marked as paid
      // here; the server confirms payment with SSLCommerz later.
      window.location.assign(response.data.gatewayUrl);
    } catch (reason) {
      setCheckoutError(getApiErrorMessage(reason));
      setCheckoutLoading(false);
    }
  }

  if (authLoading) {
    return (
      <div className="page-container page-content">
        <div aria-live="polite" className="state-panel">
          <span className="loading-dot" />
          <p>Checking your session…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page-container page-content">
        <div className="state-panel">
          <p>Sign in to view verified contributions and support CrimsonCare.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container page-content">
      <header className="page-intro page-intro-row">
        <div>
          <p className="eyebrow">Support the mission</p>
          <h1>Community funding</h1>
          <p>
            Every contribution helps keep CrimsonCare running for donors,
            volunteers, and families across Bangladesh. Totals below include
            only payments confirmed by our payment provider.
          </p>
        </div>
        <button className="button button-primary" type="button" onClick={openGiveModal}>
          Give fund
        </button>
      </header>

      {notice && (
        <div
          className={`funding-notice ${notice.tone === "success" ? "funding-notice-success" : "funding-notice-error"}`}
          role={notice.tone === "error" ? "alert" : "status"}
        >
          <span>{notice.text}</span>
          <button
            aria-label="Dismiss message"
            className="funding-notice-close"
            onClick={() => setNotice(null)}
            type="button"
          >
            ×
          </button>
        </div>
      )}

      <section className="funding-summary-grid" aria-label="Verified funding summary">
        <article className="funding-summary-card funding-summary-primary">
          <span>Total verified funding</span>
          <strong>{formatMinorCurrency(summary.totalMinor, summary.currency)}</strong>
          <small>Only server-verified successful payments are counted.</small>
        </article>
        <article className="funding-summary-card">
          <span>Verified contributions</span>
          <strong>{summary.count}</strong>
          <small>Pending, failed, and canceled checkouts are excluded.</small>
        </article>
      </section>

      <section className="funding-list-section" aria-labelledby="funding-list-heading">
        <div className="dashboard-section-heading">
          <h2 id="funding-list-heading">Contributors</h2>
        </div>
        {listLoading ? (
          <div aria-live="polite" className="state-panel">
            <span className="loading-dot" />
            <p>Loading verified contributions…</p>
          </div>
        ) : listError ? (
          <div className="state-panel state-panel-error" role="alert">
            <p>We couldn’t load the funding list.</p>
            <span>{listError}</span>
          </div>
        ) : rows.length === 0 ? (
          <div className="state-panel">
            <p>No verified contributions yet.</p>
            <span>Be the first to support CrimsonCare with the Give fund button.</span>
          </div>
        ) : (
          <div className="dashboard-table-wrap">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Supporter</th>
                  <th>Amount</th>
                  <th>Funding date</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row._id}>
                    <td>{row.userName}</td>
                    <td>
                      <strong>{formatMinorCurrency(row.amountMinor, row.currency)}</strong>
                    </td>
                    <td>{formatFundingDate(row.fundingDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {!listLoading && !listError && pages > 1 && (
          <nav aria-label="Funding pages" className="dashboard-actions">
            <button
              className="button button-outline"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              type="button"
            >
              Previous
            </button>
            <span>
              Page {page} of {pages}
            </span>
            <button
              className="button button-outline"
              disabled={page >= pages}
              onClick={() => setPage((current) => Math.min(pages, current + 1))}
              type="button"
            >
              Next
            </button>
          </nav>
        )}
      </section>

      <Modal
        open={giveOpen}
        title="Give fund to CrimsonCare"
        onClose={() => {
          if (!checkoutLoading) setGiveOpen(false);
        }}
      >
        <form className="funding-form" onSubmit={startCheckout}>
          <p className="form-message">
            You will be redirected to SSLCommerz secure checkout. A
            contribution is recorded only after the payment is verified on our
            server.
          </p>
          <div className="funding-presets" role="group" aria-label="Preset amounts">
            {presets.map((amount) => (
              <button
                className={`funding-preset${amountInput === String(amount) ? " is-selected" : ""}`}
                key={amount}
                onClick={() => setAmountInput(String(amount))}
                type="button"
              >
                ৳{amount.toLocaleString("en-US")}
              </button>
            ))}
          </div>
          <label className="field">
            <span>Amount (BDT)</span>
            <input
              inputMode="decimal"
              max={MAX_MAJOR}
              min={MIN_MAJOR}
              onChange={(event) => setAmountInput(event.target.value)}
              required
              step="0.01"
              type="number"
              value={amountInput}
            />
          </label>
          {checkoutError && (
            <p className="form-message form-message-error" role="alert">
              {checkoutError}
            </p>
          )}
          <div className="modal-actions">
            <button
              className="button button-outline"
              disabled={checkoutLoading}
              onClick={() => setGiveOpen(false)}
              type="button"
            >
              Cancel
            </button>
            <button className="button button-primary" disabled={checkoutLoading} type="submit">
              {checkoutLoading ? "Redirecting to SSLCommerz…" : "Continue to secure payment"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
