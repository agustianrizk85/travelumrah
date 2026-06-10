import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { apiAuth, setToken, getToken } from "./api";

type User = {
  id: string;
  nama: string;
  email: string;
  phone?: string;
  role: string;
  agen_tier?: string;
  agen_code?: string;
  nik?: string;
  tgl_lahir?: string;
  kota?: string;
  alamat?: string;
  avatar_initial?: string;
  member_sejak?: string;
  poin?: number;
};

type AuthCtx = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    if (!getToken()) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const r = await apiAuth.me();
      setUser(r.user);
    } catch {
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  return (
    <Ctx.Provider value={{
      user, loading,
      login: async (email, password) => {
        const r = await apiAuth.login(email, password);
        setToken(r.token);
        setUser(r.user);
      },
      register: async (data) => {
        const r = await apiAuth.register(data);
        setToken(r.token);
        setUser(r.user);
      },
      logout: async () => {
        try { await apiAuth.logout(); } catch {}
        setToken(null);
        setUser(null);
      },
      refresh,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}
