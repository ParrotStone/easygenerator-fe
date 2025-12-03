import { useAuth } from '@/context/AuthContext';
import React from 'react';
import { useLocation } from 'wouter';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, ready } = useAuth();
  const [, setLocation] = useLocation();

  if (!ready) return <div className="p-4">Loading...</div>;

  if (!user) {
    setLocation('/login');
    return null;
  }

  return <>{children}</>;
};
