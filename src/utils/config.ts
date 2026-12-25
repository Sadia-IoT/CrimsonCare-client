const configuredApiUrl = (
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000"
)
  .trim()
  .replace(/\/+$/, "");

// Accept either an origin ("http://localhost:5000") or the API root
// ("http://localhost:5000/api") so both documented env shapes work.
export const API_ORIGIN = configuredApiUrl.endsWith("/api")
  ? configuredApiUrl.slice(0, -4)
  : configuredApiUrl;

export const API_BASE_URL = `${API_ORIGIN}/api`;

const configuredAuthUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.trim();

// The Better Auth client expects the full auth base including its basePath.
export const BETTER_AUTH_BASE_URL = (
  configuredAuthUrl || `${API_ORIGIN}/api/auth/better`
).replace(/\/+$/, "");

export const appConfig = {
  apiBaseUrl: API_BASE_URL,
};
