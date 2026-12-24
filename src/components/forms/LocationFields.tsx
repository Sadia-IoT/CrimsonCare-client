"use client";

import { useLocations } from "@/hooks/useLocations";

interface LocationFieldsProps {
  district: string;
  upazila: string;
  onDistrictChange: (value: string) => void;
  onUpazilaChange: (value: string) => void;
  disabled?: boolean;
}

export function LocationFields({
  district,
  upazila,
  onDistrictChange,
  onUpazilaChange,
  disabled = false,
}: LocationFieldsProps) {
  const { districts, upazilas, loadingDistricts, loadingUpazilas, error } =
    useLocations(district);

  return (
    <div className="location-fields">
      <label className="field">
        <span>District</span>
        <select
          disabled={disabled || loadingDistricts || Boolean(error)}
          onChange={(event) => {
            onDistrictChange(event.target.value);
            onUpazilaChange("");
          }}
          required
          value={district}
        >
          <option value="">
            {loadingDistricts ? "Loading districts…" : "Choose a district"}
          </option>
          {districts.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Upazila</span>
        <select
          disabled={
            disabled || !district || loadingUpazilas || Boolean(error)
          }
          onChange={(event) => onUpazilaChange(event.target.value)}
          required
          value={upazila}
        >
          <option value="">
            {!district
              ? "Choose a district first"
              : loadingUpazilas
                ? "Loading upazilas…"
                : "Choose an upazila"}
          </option>
          {upazilas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p className="form-message form-message-error" role="alert">
          Location options could not be loaded. {error}
        </p>
      )}
    </div>
  );
}
