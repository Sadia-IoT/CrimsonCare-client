"use client";

import { useEffect, useState } from "react";
import { apiGet, getApiErrorMessage } from "@/services/api";
import type { District } from "@/types/api";

interface UpazilaResult {
  districtId: string;
  upazilas: string[];
  error: string | null;
}

interface UseLocationsResult {
  districts: District[];
  upazilas: string[];
  loadingDistricts: boolean;
  loadingUpazilas: boolean;
  error: string | null;
}

export function useLocations(districtName: string): UseLocationsResult {
  const [districts, setDistricts] = useState<District[]>([]);
  const [upazilaResult, setUpazilaResult] = useState<UpazilaResult | null>(null);
  const [loadingDistricts, setLoadingDistricts] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiGet<District[]>("/locations/districts", { signal: controller.signal })
      .then((response) => setDistricts(response.data))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(reason));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingDistricts(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const selectedDistrict = districts.find(
      (district) => district.name === districtName,
    );
    if (!selectedDistrict) return;

    const controller = new AbortController();
    apiGet<string[]>(
      `/locations/districts/${encodeURIComponent(selectedDistrict.id)}/upazilas`,
      { signal: controller.signal },
    )
      .then((response) =>
        setUpazilaResult({
          districtId: selectedDistrict.id,
          upazilas: response.data,
          error: null,
        }),
      )
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) {
          setUpazilaResult({
            districtId: selectedDistrict.id,
            upazilas: [],
            error: getApiErrorMessage(reason),
          });
        }
      });

    return () => controller.abort();
  }, [districtName, districts]);

  const selectedDistrict = districts.find(
    (district) => district.name === districtName,
  );
  const currentUpazilaResult =
    selectedDistrict?.id === upazilaResult?.districtId ? upazilaResult : null;

  return {
    districts,
    upazilas: currentUpazilaResult?.upazilas ?? [],
    loadingDistricts,
    loadingUpazilas: Boolean(selectedDistrict && !currentUpazilaResult),
    error: error ?? currentUpazilaResult?.error ?? null,
  };
}
