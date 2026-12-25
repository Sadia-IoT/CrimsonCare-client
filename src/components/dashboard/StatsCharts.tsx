import type { DonationStatus } from "@/types/api";

export interface MonthlyRequestPoint {
  month: string;
  label: string;
  count: number;
}

const statusOrder: Array<{ key: DonationStatus; label: string }> = [
  { key: "pending", label: "Pending" },
  { key: "inprogress", label: "In progress" },
  { key: "done", label: "Done" },
  { key: "canceled", label: "Canceled" },
];

export function RequestStatusChart({
  counts,
}: {
  counts: Record<DonationStatus, number>;
}) {
  const total = statusOrder.reduce((sum, item) => sum + (counts[item.key] ?? 0), 0);

  return (
    <section className="dashboard-chart-card" aria-labelledby="status-chart-title">
      <header className="dashboard-chart-header">
        <div>
          <p className="eyebrow">Status mix</p>
          <h3 id="status-chart-title">Requests by status</h3>
        </div>
        <span className="dashboard-chart-total">{total} total</span>
      </header>
      {total === 0 ? (
        <p className="dashboard-chart-empty">No donation requests have been created yet.</p>
      ) : (
        <ul className="status-bars">
          {statusOrder.map(({ key, label }) => {
            const count = counts[key] ?? 0;
            const percent = Math.round((count / total) * 100);
            return (
              <li key={key}>
                <div className="status-bar-label">
                  <span>{label}</span>
                  <strong>
                    {count} <small>({percent}%)</small>
                  </strong>
                </div>
                <div
                  aria-label={`${label}: ${count} of ${total} requests`}
                  className="status-bar-track"
                  role="img"
                >
                  <span
                    className={`status-bar-fill status-bar-${key}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export function MonthlyRequestsChart({ points }: { points: MonthlyRequestPoint[] }) {
  const max = Math.max(1, ...points.map((point) => point.count));
  const total = points.reduce((sum, point) => sum + point.count, 0);
  const description = points
    .map((point) => `${point.label}: ${point.count}`)
    .join(", ");

  return (
    <section className="dashboard-chart-card" aria-labelledby="monthly-chart-title">
      <header className="dashboard-chart-header">
        <div>
          <p className="eyebrow">Trend</p>
          <h3 id="monthly-chart-title">New requests, last 6 months</h3>
        </div>
        <span className="dashboard-chart-total">{total} in range</span>
      </header>
      {points.length === 0 ? (
        <p className="dashboard-chart-empty">No request history is available yet.</p>
      ) : (
        <div aria-label={`Monthly requests — ${description}`} className="monthly-chart" role="img">
          {points.map((point) => {
            const [monthName = point.label, year = ""] = point.label.split(" ");
            const height = point.count === 0 ? 0 : Math.max(8, Math.round((point.count / max) * 100));
            return (
              <div className="monthly-column" key={point.month}>
                <span className="monthly-value">{point.count}</span>
                <div className="monthly-track">
                  <span className="monthly-fill" style={{ height: `${height}%` }} />
                </div>
                <span className="monthly-label">
                  {monthName}
                  <small>{year}</small>
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
