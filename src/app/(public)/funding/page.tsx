import { Suspense } from "react";
import { FundingView } from "@/components/funding/FundingView";

export default function FundingPage() {
  return (
    <Suspense
      fallback={
        <div className="page-container page-content">
          <div aria-live="polite" className="state-panel">
            <span className="loading-dot" />
            <p>Loading funding…</p>
          </div>
        </div>
      }
    >
      <FundingView />
    </Suspense>
  );
}
