import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearStoredSession,
  getStoredToken,
  getStoredUser,
  setStoredSession,
} from '../api/client';
import { authApi, extractApiError } from '../api/services';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => getStoredUser());
  const [isCheckingSession, setIsCheckingSession] = useState(Boolean(getStoredToken()));

  useEffect(() => {
    let mounted = true;
    const verifySession = async () => {
      if (!token) {
        if (mounted) setIsCheckingSession(false);
        return;
      }

      try {
        const res = await authApi.getProfile();
        if (mounted && res?.data) {
          setUser(res.data);
          setStoredSession(token, res.data);
        }
      } catch (err) {
        const parsed = extractApiError(err);
        if (mounted && (parsed.status === 401 || parsed.status === 403)) {
          clearStoredSession();
          setToken(null);
          setUser(null);
        }
      } finally {
        if (mounted) setIsCheckingSession(false);
      }
    };

    verifySession();
    return () => {
      mounted = false;
    };
  }, [token]);

  const login = useCallback(async (credentials) => {
    const res = await authApi.login(credentials);
    const accessToken = res?.data?.access_token;
    const userData = res?.data?.user;

    if (!accessToken || !userData) {
      throw new Error('Respons login dari server tidak lengkap.');
    }

    setStoredSession(accessToken, userData);
    setToken(accessToken);
    setUser(userData);
    return userData;
  }, []);

  const logout = useCallback(async () => {
    try {
      if (token) {
        await authApi.logout();
      }
    } catch {
      // Tetap bersihkan sesi lokal meskipun token sudah kedaluwarsa atau server offline
    } finally {
      clearStoredSession();
      setToken(null);
      setUser(null);
    }
  }, [token]);

  const isAuthenticated = Boolean(token && user);
  const isAdmin = Boolean(isAuthenticated && user?.role === 'admin');

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated,
        isAdmin,
        isCheckingSession,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return ctx;
}
