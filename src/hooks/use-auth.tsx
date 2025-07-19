"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onIdTokenChanged, User, signInWithCustomToken, signOut } from 'firebase/auth';
import { auth as clientAuth } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children,
  session
}: {
  children: React.ReactNode;
  session: string | null;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session && !user) {
        signInWithCustomToken(clientAuth, session).catch(error => {
            console.error("Error signing in with custom token:", error);
        });
    }
  }, [session, user]);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(clientAuth, async (user) => {
      setUser(user);
      setLoading(false);
      
      if (user) {
        const token = await user.getIdToken();
        document.cookie = `session=${token}; path=/; max-age=3600; samesite=lax`; // 1 hour
      } else {
        document.cookie = 'session=; path=/; max-age=-1;';
      }
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(clientAuth);
  };

  if (loading) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
