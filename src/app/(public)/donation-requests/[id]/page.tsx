import { Suspense } from "react";
import { DonationRequestDetails } from "@/components/requests/DonationRequestDetails";

async function RequestPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DonationRequestDetails id={id} />;
}

export default function DonationRequestDetailPage({
  params,
}: PageProps<"/donation-requests/[id]">) {
  return (
    <Suspense
      fallback={
        <div aria-live="polite" className="page-container page-content">
          <div className="state-panel">Loading request details…</div>
        </div>
      }
    >
      <RequestPageContent params={params} />
    </Suspense>
  );
}
