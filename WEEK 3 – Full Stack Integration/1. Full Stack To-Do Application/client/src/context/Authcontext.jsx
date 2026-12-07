import { createContext, useContext, useEffect, useState } from "react";
import AuthService from "../service/AuthService";
import { setUnauthorizedHandler } from "../lib/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = setUnauthorizedHandler(() => {
      AuthService.logout();
      setUser(null);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      try {
        if (AuthService.hasToken()) {
          const currentUser = await AuthService.getCurrentUser();
          if (active) setUser(currentUser);
        }
      } catch (requestError) {
        const status = requestError.response?.status;
        if (status === 401 || status === 403 || status === 404) {
          AuthService.logout();
          if (active) setUser(null);
        }
        if (active) setError(requestError);
      } finally {
        if (active) setLoading(false);
      }
    };

    Promise.resolve().then(restoreSession);
    return () => {
      active = false;
    };
  }, []);

  const register = async (userData) => {
    setError(null);
    setIsSubmitting(true);
    try {
      return await AuthService.register(userData);
    } catch (requestError) {
      setError(requestError);
      throw requestError;
    } finally {
      setIsSubmitting(false);
    }
  };

  const login = async (credentials, options) => {
    setError(null);
    setIsSubmitting(true);
    try {
      await AuthService.login(credentials, options);
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);
      return currentUser;
    } catch (requestError) {
      AuthService.logout();
      setUser(null);
      setError(requestError);
      throw requestError;
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
    setError(null);
  };

  const refreshUser = async () => {
    const currentUser = await AuthService.getCurrentUser();
    setUser(currentUser);
    return currentUser;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isSubmitting, error, register, login, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Keep the hook with its provider so auth context stays in this single file.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return context;
};