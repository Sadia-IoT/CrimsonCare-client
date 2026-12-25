"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { betterAuthClient } from "@/lib/better-auth-client";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "donor" | "volunteer";
  status: "active" | "blocked";
  image?: string | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    setLoading(true);
    try {
      const result = await betterAuthClient.getSession();
      const sessionUser = result.data?.user as Partial<AuthUser> | undefined;
      if (
        sessionUser?.id &&
        sessionUser.name &&
        sessionUser.email &&
        (sessionUser.role === "admin" ||
          sessionUser.role === "donor" ||
          sessionUser.role === "volunteer") &&
        (sessionUser.status === "active" || sessionUser.status === "blocked")
      ) {
        setUser({
          id: sessionUser.id,
          name: sessionUser.name,
          email: sessionUser.email,
          role: sessionUser.role,
          status: sessionUser.status,
          image: sessionUser.image,
        });
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void refreshSession());
  }, [refreshSession]);

  const logout = useCallback(async () => {
    await betterAuthClient.signOut();
    window.localStorage.removeItem("crimsoncare-custom-token");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, refreshSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider.");
  return value;
}
