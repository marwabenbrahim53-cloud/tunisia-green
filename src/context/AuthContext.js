'use client';

import { createContext, useContext, useState } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(() => {
    if (typeof window === 'undefined') return null;
    try {
      const savedUser = localStorage.getItem('tg_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (err) {
      console.error(err);
      return null;
    }
  });

  const loginUser = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem('tg_user', JSON.stringify(userData));
    } catch (err) {
      console.error(err);
    }
  };

  const logoutUser = () => {
    setUser(null);
    try {
      localStorage.removeItem('tg_user');
    } catch (err) {
      console.error(err);
    }
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}