import type { ApiEnvelope } from "@/types/api";
import { betterAuthClient } from "@/lib/better-auth-client";
import { API_BASE_URL } from "@/utils/config";

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export async function apiGet<T>(
  path: string,
  options: Pick<RequestInit, "signal"> = {},
): Promise<ApiEnvelope<T>> {
  return apiRequest<T>(path, { method: "GET", ...options });
}

export async function apiPost<T>(
  path: string,
  body: unknown,
  options: Pick<RequestInit, "signal"> = {},
): Promise<ApiEnvelope<T>> {
  return apiRequest<T>(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    ...options,
  });
}

export async function apiPatch<T>(
  path: string,
  body: unknown,
  options: Pick<RequestInit, "signal"> = {},
): Promise<ApiEnvelope<T>> {
  return apiRequest<T>(path, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    ...options,
  });
}

export async function apiDelete<T>(
  path: string,
  options: Pick<RequestInit, "signal"> = {},
): Promise<ApiEnvelope<T>> {
  return apiRequest<T>(path, { method: "DELETE", ...options });
}

async function getBearerToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;

  try {
    const result = await betterAuthClient.token();
    return result.data?.token ?? null;
  } catch {
    return null;
  }
}

async function apiRequest<T>(
  path: string,
  options: Pick<RequestInit, "method" | "headers" | "body" | "signal">,
): Promise<ApiEnvelope<T>> {
  const bearerToken = await getBearerToken();
  const suppliedHeaders =
    options.headers instanceof Headers
      ? Object.fromEntries(options.headers.entries())
      : (options.headers as Record<string, string> | undefined);
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    credentials: "include",
    ...options,
    headers: {
      ...suppliedHeaders,
      ...(bearerToken ? { authorization: `Bearer ${bearerToken}` } : {}),
    },
  });
  const body = (await response.json().catch(() => null)) as
    | (ApiEnvelope<T> & { message?: string })
    | null;

  if (!response.ok) {
    throw new ApiRequestError(
      body?.message ?? `The request failed (${response.status}).`,
      response.status,
    );
  }
  if (!body) {
    throw new ApiRequestError("The server returned an unexpected response.", response.status);
  }

  return body;
}

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof ApiRequestError) return error.message;
  return "The service could not be reached. Check the connection and try again.";
}
