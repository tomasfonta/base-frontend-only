if (!import.meta.env.VITE_API_BASE_URL) {
  console.error("[config] VITE_API_BASE_URL is not defined — API calls will fail");
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

/** Thin fetch wrapper: prefixes the API base URL and sets a JSON content type by default. */
export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`${BASE_URL}${path}`, { ...init, headers });
}
