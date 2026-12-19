import { useCallback, useEffect, useState } from "react";
import AuthContext from "./authContextValue";
import { readSession, logOut as doLogOut, updateAddress as doUpdateAddress } from "../utils/auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession());

  // Sync across tabs
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === "smartcart_demo_session") {
        setUser(readSession());
      }
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const logOut = useCallback(() => {
    doLogOut();
    setUser(null);
  }, []);

  const updateAddress = useCallback((address) => {
    if (!user?.id) return false;
    const ok = doUpdateAddress(user.id, address);
    if (ok) setUser((prev) => (prev ? { ...prev, address } : prev));
    return ok;
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser, logOut, updateAddress }}>
      {children}
    </AuthContext.Provider>
  );
}
