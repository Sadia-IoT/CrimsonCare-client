"use client";

import { useState, type FormEvent } from "react";
import { LocationFields } from "@/components/forms/LocationFields";
import { apiGet, getApiErrorMessage } from "@/services/api";
import type { DonorSummary } from "@/types/api";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function DonorSearchForm() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [donors, setDonors] = useState<DonorSummary[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSearched(true);
    setLoading(true);
    setError(null);
    const query = new URLSearchParams({ bloodGroup, district, upazila });
    try {
      const result = await apiGet<DonorSummary[]>(
        `/donors/search?${query.toString()}`,
      );
      setDonors(result.data);
    } catch (reason) {
      setDonors([]);
      setError(getApiErrorMessage(reason));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className="search-form form-surface" onSubmit={search}>
        <label className="field">
          <span>Blood group</span>
          <select
            onChange={(event) => setBloodGroup(event.target.value)}
            required
            value={bloodGroup}
          >
            <option value="">Choose a blood group</option>
            {bloodGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </label>
        <LocationFields
          district={district}
          onDistrictChange={setDistrict}
          onUpazilaChange={setUpazila}
          upazila={upazila}
        />
        <button className="button button-primary search-submit" type="submit">
          {loading ? "Searching…" : "Find matching donors"}
        </button>
      </form>

      <section
        aria-live="polite"
        className="search-results"
        id="search-results"
      >
        {!hasSearched && (
          <div className="state-panel">
            <p>Your search starts here.</p>
            <span>
              Choose a blood group and location. Donor details are not loaded
              until you submit a search.
            </span>
          </div>
        )}
        {loading && (
          <div className="state-panel">
            <span className="loading-dot" />
            <p>Looking for active donors in this area…</p>
          </div>
        )}
        {error && (
          <div className="state-panel state-panel-error" role="alert">
            <p>We couldn’t complete the search.</p>
            <span>{error}</span>
          </div>
        )}
        {hasSearched && !loading && !error && donors.length === 0 && (
          <div className="state-panel">
            <p>No matching donors found.</p>
            <span>Try another nearby location or blood group.</span>
          </div>
        )}
        {!loading && !error && donors.length > 0 && (
          <div className="donor-grid">
            {donors.map((donor) => (
              <article className="donor-card" key={donor._id}>
                <span aria-hidden="true" className="donor-initial">
                  {donor.name.trim().charAt(0).toUpperCase()}
                </span>
                <div>
                  <h2>{donor.name}</h2>
                  <p>
                    {donor.upazila}, {donor.district}
                  </p>
                </div>
                <span className="blood-chip">{donor.bloodGroup}</span>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
