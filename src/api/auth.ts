import { apiRequest } from "./client";
import type { AdminLoginResponse, AdminProfile } from "./types";

export function loginAdmin(email: string, password: string) {
  return apiRequest<AdminLoginResponse>("/api/v1/admin/auth/login", {
    method: "POST",
    auth: false,
    body: { email, password },
  });
}

export function getCurrentAdmin(signal?: AbortSignal) {
  return apiRequest<AdminProfile>("/api/v1/admin/auth/me", { signal });
}

export function logoutAdmin() {
  return apiRequest<{ success: boolean; message: string }>(
    "/api/v1/admin/auth/logout",
    { method: "POST" },
  );
}
