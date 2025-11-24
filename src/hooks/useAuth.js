import { useState, useEffect } from "react";
import { loginUser, registerUser, getCurrentUser } from "../api/authService";
import { getToken, setToken, removeToken, STORAGE_KEYS } from "../utils/constants";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(getToken() || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const logout = () => {
    removeToken();
    setTokenState(null);
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  useEffect(() => {
    const loadCurrentUser = async () => {
      const storedToken = getToken();
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const userData = await getCurrentUser();
        setUser(userData);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
      } catch (err) {
        console.error("Failed to load current user:", err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    loadCurrentUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      const response = await loginUser(email, password);
      
      if (!response.flag || !response.token) {
        throw new Error(response.message || "Login failed");
      }
      
      setToken(response.token);
      setTokenState(response.token);
      
      try {
        const userData = await getCurrentUser();
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
        setUser(userData);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        throw new Error("Failed to load user information");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError(err.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const data = await registerUser(userData);
      
      if (!data || !data.success) {
        throw new Error(data?.message || "Registration failed");
      }
    } catch (err) {
      console.error("Registration failed:", err);
      setError(err.message || "Registration failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    token,
    isLoading: loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!user,
  };
}

