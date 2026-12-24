import { DonorSearchForm } from "@/components/search/DonorSearchForm";
import { SectionHeading } from "@/components/home/SectionHeading";

export default function SearchDonorsPage() {
  return (
    <div className="page-container page-content">
      <header className="page-intro">
        <p className="eyebrow">Search the network</p>
        <h1>Find donors near you</h1>
        <p>
          Choose a blood group and a district/upazila. Results are limited to
          active donor profiles that match your search.
        </p>
      </header>
      <section className="search-page-section">
        <SectionHeading
          eyebrow="Your search"
          title="Start with the details you know"
        />
        <DonorSearchForm />
      </section>
    </div>
  );
}
