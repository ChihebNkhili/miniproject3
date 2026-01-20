import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ token: null, user: null });
  const [loading, setLoading] = useState(true);

  const setSession = (token, user) => {
    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      delete api.defaults.headers.common.Authorization;
    }
    setAuth({ token, user });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        setAuth({ token, user });
      } catch (err) {
        console.error("Failed to parse stored user", err);
        setSession(null, null);
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const { data } = await api.post("/auth/login", credentials);
      if (data?.token && data?.user) {
        setSession(data.token, data.user);
      }
      return { success: true, ...data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const register = async (payload) => {
    try {
      // Minimal client-side validation
      const requiredFields = ["firstName", "lastName", "email", "password", "gender", "phone"];
      for (const field of requiredFields) {
        if (!payload[field] || (typeof payload[field] === "string" && !payload[field].trim())) {
          return { success: false, message: `Missing required field: ${field}` };
        }
      }

      // Gender must be male or female
      if (!["male", "female"].includes(payload.gender.toLowerCase())) {
        return { success: false, message: "Gender must be 'male' or 'female'" };
      }

      const { data } = await api.post("/auth/register", payload);
      if (data?.token && data?.user) {
        setSession(data.token, data.user);
      }
      return { success: true, ...data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const googleLogin = async (idToken) => {
    try {
      const { data } = await api.post("/auth/google", { idToken });
      if (data?.token && data?.user) {
        setSession(data.token, data.user);
      }
      return { success: true, ...data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const forgotPassword = async (email) => {
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      return { success: true, message: data.message, resetLink: data.resetLink };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to request password reset" };
    }
  };

  const resetPassword = async (token, password) => {
    try {
      const { data } = await api.post(`/auth/reset-password/${token}`, { password });
      return { success: true, message: data.message };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to reset password" };
    }
  };

  const logout = () => setSession(null, null);

  const isAuthenticated = Boolean(auth?.token && auth?.user);
  const isAdmin = auth?.user?.role === "admin";
  const isModerator = auth?.user?.role === "moderator" || isAdmin;

  return (
    <AuthContext.Provider
      value={{
        auth,
        user: auth?.user || null,
        token: auth?.token || null,
        setAuth,
        login,
        register,
        googleLogin,
        logout,
        forgotPassword,
        resetPassword,
        isAuthenticated,
        isAdmin,
        isModerator,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
