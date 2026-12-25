/**
 * Formats an integer amount in minor currency units (for example poisha)
 * for display. 12550 BDT minor units -> "৳125.50".
 */
export function formatMinorCurrency(minor: number, currency = "BDT"): string {
  const safeMinor = Number.isFinite(minor) ? Math.trunc(minor) : 0;
  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safeMinor / 100);
  } catch {
    return `${currency} ${(safeMinor / 100).toFixed(2)}`;
  }
}

/**
 * Parses a major-unit amount typed by a user into integer minor units
 * without floating point rounding errors. Returns null when invalid.
 */
export function parseMajorAmountToMinor(value: string): number | null {
  const normalized = value.trim();
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(normalized);
  if (!match?.[1]) return null;
  const major = Number(match[1]);
  const minorPart = Number((match[2] ?? "").padEnd(2, "0") || "0");
  const total = major * 100 + minorPart;
  return Number.isSafeInteger(total) ? total : null;
}
