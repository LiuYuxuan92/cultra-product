'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type AuthContextValue = {
  userId: string | null;
  isLoading: boolean;
  login: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'cultra_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.userId) setUserId(parsed.userId);
      } catch {}
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string) => {
    // Simple auto-register: use email as userId for demo
    const uid = `user_${Date.now()}`;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ userId: uid, email }));
    setUserId(uid);
  };

  return (
    <AuthContext.Provider value={{ userId, isLoading, login }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
