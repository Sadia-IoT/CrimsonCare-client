import { createAuthClient } from "better-auth/client";
import { jwtClient } from "better-auth/client/plugins";
import { BETTER_AUTH_BASE_URL } from "@/utils/config";

export const betterAuthClient = createAuthClient({
  baseURL: BETTER_AUTH_BASE_URL,
  plugins: [jwtClient()],
});
