import React, { createContext, useContext, useState, useEffect, useRef } from "react";

// Create Auth Context
const AuthContext = createContext();

// Base API URL from environment variable
const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

// Helper: safely get stored user from localStorage
const getStoredUser = () => {
  try {
    const stored = localStorage.getItem("user");
    const user = stored ? JSON.parse(stored) : null;
    return (user && user.access_token) ? user : null;
  } catch (err) {
    console.warn("Error parsing user from localStorage:", err);
    localStorage.removeItem("user");
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(false);
  const wsRef = useRef(null);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user && user.access_token) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // FIX: Initialize WebSocket - depend only on token (not ws object to avoid infinite loop)
  // FIX: Properly replace http(s):// with ws(s):// for WebSocket URL
  useEffect(() => {
    if (!user || !user.access_token) {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
      return;
    }

    const wsBase = API_URL.replace(/^http/, "ws");
    const socket = new WebSocket(`${wsBase}/ws?token=${user.access_token}`);

    socket.onopen = () => console.log("WebSocket connected");
    socket.onclose = () => console.log("WebSocket closed");
    socket.onerror = (err) => console.error("WebSocket error:", err);
    socket.onmessage = (msg) => console.log("WebSocket message:", msg.data);

    wsRef.current = socket;

    return () => {
      socket.close();
      wsRef.current = null;
    };
  }, [user?.access_token]); // FIX: only re-run when token changes

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/v1/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Registration failed");

      setUser({
        id: data.customer_id,
        name: data.name,
        email: data.email,
        access_token: data.access_token,
        refresh_token: data.refresh_token,
      });

      setLoading(false);
      return { id: data.customer_id, name, email };
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Login failed");

      const userInfoRes = await fetch(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${data.access_token}` },
      });
      const userInfo = await userInfoRes.json();
      if (!userInfoRes.ok) throw new Error(userInfo.detail || "Failed to fetch user info");

      setUser({ ...userInfo, access_token: data.access_token, refresh_token: data.refresh_token });
      setLoading(false);
      return userInfo;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await fetch(`${API_URL}/logout`, { method: "POST" });
    } catch (err) {
      console.error("Backend logout failed:", err);
    } finally {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
      setUser(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, ws: wsRef.current }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
