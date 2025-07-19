"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onIdTokenChanged, User, signInWithCustomToken, signOut } from 'firebase/auth';
import { auth as clientAuth } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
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
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (session && !user) {
      signInWithCustomToken(clientAuth, session).catch(error => {
        console.error("Error signing in with custom token:", error);
        // Clear bad cookie
        document.cookie = 'session=; path=/; max-age=-1;';
      });
    }
  }, [session, user]);

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(clientAuth, async (newUser) => {
      setUser(newUser);
      setLoading(false);
      
      const isAuthPage = pathname === '/login' || pathname === '/signup';

      if (newUser) {
        const token = await newUser.getIdToken(true);
        // Set cookie to persist session across tabs
        document.cookie = `session=${token}; path=/; max-age=3600; samesite=lax`;
        if (isAuthPage) {
          router.replace('/');
        }
      } else {
        // Clear cookie
        document.cookie = 'session=; path=/; max-age=-1;';
        if (!isAuthPage) {
          router.replace('/login');
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);

  const logout = async () => {
    await signOut(clientAuth);
    setUser(null); // Explicitly set user to null
    router.push('/login');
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
