import { getCurrentAdmin, loginAdmin, logoutAdmin } from "@/api/auth";
import {
  clearSession,
  getAccessToken,
  persistSession,
  setUnauthorizedHandler,
} from "@/api/client";
import type { AdminProfile } from "@/api/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router";

type AuthContextValue = {
  admin: AdminProfile | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  login: (email: string, password: string, remember: boolean) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const clearAuth = useCallback(() => {
    clearSession();
    setAdmin(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearAuth();
      void navigate("/login", { replace: true });
    });
    return () => setUnauthorizedHandler(null);
  }, [clearAuth, navigate]);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setIsBootstrapping(false);
      return;
    }

    const controller = new AbortController();
    getCurrentAdmin(controller.signal)
      .then((profile) => {
        setAdmin(profile);
      })
      .catch(() => {
        clearAuth();
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsBootstrapping(false);
        }
      });

    return () => controller.abort();
  }, [clearAuth]);

  const login = useCallback(
    async (email: string, password: string, remember: boolean) => {
      const response = await loginAdmin(email, password);
      persistSession(response.access_token, response.expires_at, remember);
      setAdmin(response.admin);
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      if (getAccessToken()) {
        await logoutAdmin();
      }
    } catch {
      // Always clear the local session even if revoke fails.
    } finally {
      clearAuth();
      void navigate("/login", { replace: true });
    }
  }, [clearAuth, navigate]);

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      isBootstrapping,
      login,
      logout,
    }),
    [admin, isBootstrapping, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
