import React from "react";
import { useAuth } from "./AuthContext";

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuth } = useAuth();
  if (!isAuth) return <div className="p-6">No autorizado.</div>;
  return <>{children}</>;
}
