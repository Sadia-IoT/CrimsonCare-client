import { RequestFeed } from "@/components/home/RequestFeed";
import { SectionHeading } from "@/components/home/SectionHeading";

export default function DonationRequestsPage() {
  return (
    <div className="page-container page-content">
      <header className="page-intro page-intro-row">
        <div>
          <p className="eyebrow">Community requests</p>
          <h1>Blood donation requests</h1>
          <p>
            Browse current requests shared by the community. Only pending
            requests are listed here.
          </p>
        </div>
      </header>
      <section className="public-requests-list">
        <SectionHeading
          eyebrow="Open requests"
          title="Looking for a donor"
        />
        <RequestFeed limit={12} loadMore />
      </section>
    </div>
  );
}
