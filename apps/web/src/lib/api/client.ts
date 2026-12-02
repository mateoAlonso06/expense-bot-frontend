import { getAccessToken } from "@/lib/auth/session";

// Public value, inlined at build time. The default is the local API.
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

/** The API answered with an error status. A network failure is a TypeError from fetch instead. */
export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`The API answered ${status}`);
    this.name = "ApiError";
  }
}

/** GET with the user's access token. `path` starts with "/api/". */
export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  });
  if (!response.ok) throw new ApiError(response.status);
  return (await response.json()) as T;
}
