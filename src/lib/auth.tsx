import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, ApiException, type AuthUser } from "./api";

type AuthState =
  | { status: "loading"; user: null }
  | { status: "authenticated"; user: AuthUser }
  | { status: "unauthenticated"; user: null };

type AuthContextValue = AuthState & {
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (email: string, password: string, name: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: "loading", user: null });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { user } = await api.auth.me();
        if (!cancelled) setState({ status: "authenticated", user });
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiException && err.status === 401) {
          try {
            const { user } = await api.auth.refresh();
            if (!cancelled) setState({ status: "authenticated", user });
            return;
          } catch {
            /* fallthrough */
          }
        }
        if (!cancelled) setState({ status: "unauthenticated", user: null });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login: AuthContextValue["login"] = async (email, password) => {
    const { user } = await api.auth.login({ email, password });
    setState({ status: "authenticated", user });
    return user;
  };

  const signup: AuthContextValue["signup"] = async (email, password, name) => {
    const { user } = await api.auth.signup({ email, password, name });
    setState({ status: "authenticated", user });
    return user;
  };

  const logout = async () => {
    try {
      await api.auth.logout();
    } catch {
      /* always clear locally */
    }
    setState({ status: "unauthenticated", user: null });
  };

  const refresh = async () => {
    try {
      const { user } = await api.auth.refresh();
      setState({ status: "authenticated", user });
    } catch {
      setState({ status: "unauthenticated", user: null });
    }
  };

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
