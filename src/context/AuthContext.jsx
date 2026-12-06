import { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  getSessionUser,
  loginAsDemo,
  loginWithCredentials,
  logoutSession,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSessionUser());

  const refreshUser = useCallback(() => {
    setUser(getSessionUser());
  }, []);

  const login = useCallback((email, password) => {
    const nextUser = loginWithCredentials(email, password);
    setUser(nextUser);
    return nextUser;
  }, []);

  const loginDemo = useCallback((roleOrId) => {
    const nextUser = loginAsDemo(roleOrId);
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    logoutSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      loginDemo,
      logout,
      refreshUser,
    }),
    [user, login, loginDemo, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider.");
  }
  return ctx;
}
