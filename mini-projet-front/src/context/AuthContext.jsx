import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

const storageKey = "club-auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user);
      setToken(parsed.token);
    }
    setLoading(false);
  }, []);

  const persist = (nextUser, nextToken) => {
    setUser(nextUser);
    setToken(nextToken);
    if (nextUser && nextToken) {
      localStorage.setItem(storageKey, JSON.stringify({ user: nextUser, token: nextToken }));
      localStorage.setItem("token", nextToken);
    } else {
      localStorage.removeItem(storageKey);
      localStorage.removeItem("token");
    }
  };

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    persist(data.user, data.token);
    return { user: data.user, warning: data.warning };
  };

  const register = async (payload) => {
    const response = await api.post("/auth/register", payload);
    return response;
  };

  const logout = () => persist(null, null);

  const refreshProfile = async () => {
    if (!token) return;
    const { data } = await api.get("/users/me");
    persist(data, token);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
      refreshProfile,
      isAuthenticated: Boolean(user && token),
      isAdmin: user?.role === "admin",
      isModerator: user?.role === "moderator",
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

