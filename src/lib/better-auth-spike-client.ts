import { createAuthClient } from "better-auth/client";
import { jwtClient } from "better-auth/client/plugins";

export const betterAuthSpikeClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ?? "http://localhost:5000",
  plugins: [jwtClient()],
});
