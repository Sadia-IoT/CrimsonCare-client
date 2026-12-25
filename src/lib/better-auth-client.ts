import { createAuthClient } from "better-auth/client";
import { jwtClient } from "better-auth/client/plugins";

export const betterAuthClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ??
    "http://localhost:5000/api/auth/better",
  plugins: [jwtClient()],
});

export const LEGACY_TOKEN_KEY = "crimsoncare-custom-token";
