// src/context/AuthContext.tsx
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'wouter';

interface AuthContextValue {
  user: UserData | null;
  token: string | null;
  authenticate: (token: string, user: UserData) => void;
  logout: () => void;
  ready: boolean;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const sToken = localStorage.getItem('accessToken');
    const sUser = localStorage.getItem('user');
    if (sToken && sUser) {
      try {
        setToken(sToken);
        setUser(JSON.parse(sUser));
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
      }
    }
    setReady(true);
  }, []);

  const authenticate = (t: string, u: UserData) => {
    localStorage.setItem('accessToken', t);
    localStorage.setItem('user', JSON.stringify(u));
    setToken(t);
    setUser(u);
    setLocation('/');
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setLocation('/login');
  };

  const value = useMemo(() => ({ user, token, authenticate, logout, ready }), [user, token, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
