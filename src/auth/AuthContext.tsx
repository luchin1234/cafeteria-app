import React, { createContext, useContext, useEffect, useState } from "react";

type Ctx = {
  isAuth: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
};
const KEY = "auth:isAdmin";
const Auth = createContext<Ctx | null>(null);

// DEMO: credenciales de prueba (cámbialas)
const DEMO_EMAIL = "admin@cafe.local";
const DEMO_PASS  = "123456";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuth, setAuth] = useState(false);

  useEffect(() => { setAuth(localStorage.getItem(KEY) === "1"); }, []);
  const login = async (email: string, pass: string) => {
    const ok = email === DEMO_EMAIL && pass === DEMO_PASS;
    if (ok) { localStorage.setItem(KEY, "1"); setAuth(true); }
    return ok;
  };
  const logout = () => { localStorage.removeItem(KEY); setAuth(false); };

  return <Auth.Provider value={{ isAuth, login, logout }}>{children}</Auth.Provider>;
}
export function useAuth() {
  const ctx = useContext(Auth);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
