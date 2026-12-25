const TOKEN_STORAGE_KEY = "prooflynk_admin_access_token";
const TOKEN_EXPIRES_KEY = "prooflynk_admin_expires_at";
const REMEMBER_KEY = "prooflynk_admin_remember";

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  unauthorizedHandler = handler;
}

export function getApiBaseUrl() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
  if (!baseUrl) {
    throw new ApiError(
      0,
      "VITE_API_BASE_URL is not configured. Add it to your environment file.",
    );
  }
  return baseUrl.replace(/\/$/, "");
}

function getStorage(remember: boolean) {
  return remember ? window.localStorage : window.sessionStorage;
}

export function persistSession(
  token: string,
  expiresAt: string,
  remember: boolean,
) {
  clearSession();
  window.localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0");
  const storage = getStorage(remember);
  storage.setItem(TOKEN_STORAGE_KEY, token);
  storage.setItem(TOKEN_EXPIRES_KEY, expiresAt);
}

export function clearSession() {
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.localStorage.removeItem(TOKEN_EXPIRES_KEY);
  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  window.sessionStorage.removeItem(TOKEN_EXPIRES_KEY);
}

export function getAccessToken() {
  const remember = window.localStorage.getItem(REMEMBER_KEY) === "1";
  const storage = getStorage(remember);
  const token = storage.getItem(TOKEN_STORAGE_KEY);
  const expiresAt = storage.getItem(TOKEN_EXPIRES_KEY);

  if (!token) return null;

  if (expiresAt) {
    const expiry = Date.parse(expiresAt);
    if (!Number.isNaN(expiry) && expiry <= Date.now()) {
      clearSession();
      return null;
    }
  }

  return token;
}

export function isRememberedSession() {
  return window.localStorage.getItem(REMEMBER_KEY) === "1";
}

function extractDetail(payload: unknown, fallback: string) {
  if (!payload || typeof payload !== "object") return fallback;
  const detail = (payload as { detail?: unknown }).detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object" && "msg" in item) {
          return String((item as { msg: unknown }).msg);
        }
        return null;
      })
      .filter(Boolean)
      .join(". ");
  }
  return fallback;
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | null | undefined>;
  auth?: boolean;
  signal?: AbortSignal;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const url = new URL(`${getApiBaseUrl()}${path}`);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") return;
      url.searchParams.set(key, String(value));
    });
  }
  return url.toString();
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, query, auth = true, signal } = options;
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getAccessToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new ApiError(
      0,
      "Unable to reach the Prooflynk API. Check the backend URL and network connection.",
    );
  }

  const contentType = response.headers.get("content-type") ?? "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : null;

  if (response.status === 401) {
    if (auth) {
      clearSession();
      unauthorizedHandler?.();
    }
    throw new ApiError(
      401,
      extractDetail(payload, "Your session has expired. Please sign in again."),
    );
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      extractDetail(payload, `Request failed with status ${response.status}.`),
    );
  }

  return payload as T;
}
