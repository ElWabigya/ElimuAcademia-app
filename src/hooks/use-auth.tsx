"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onIdTokenChanged, User, signInWithCustomToken, signOut } from 'firebase/auth';
import { auth as clientAuth } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { AppLayout } from '@/app/app-layout';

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
    // If firebase is not configured, we can't do anything.
    if (!clientAuth) {
      setLoading(false);
      return;
    }
    
    if (session && !user) {
      signInWithCustomToken(clientAuth, session).catch(error => {
        console.error("Error signing in with custom token:", error);
        // Clear bad cookie
        document.cookie = 'session=; path=/; max-age=-1;';
      });
    }
  }, [session, user]);

  useEffect(() => {
     // If firebase is not configured, we can't do anything.
    if (!clientAuth) {
        // If we are not on an auth page, redirect to login
        if (pathname !== '/login' && pathname !== '/signup') {
            router.replace('/login');
        }
        setLoading(false);
        return;
    }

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
    if (!clientAuth) return;
    await signOut(clientAuth);
    setUser(null);
    router.push('/login');
  };
  
  if (loading) {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (!user && !isAuthPage) {
    // Show a loader while redirecting
    return (
       <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }
  
  // If firebase is not configured, show auth pages or a message
  if (!clientAuth) {
    if (isAuthPage) {
        return <>{children}</>;
    }
    return (
        <div className="flex h-screen w-full items-center justify-center text-center p-4">
           <div>
             <h2 className="text-2xl font-bold mb-2">Firebase Not Configured</h2>
             <p className="text-muted-foreground">Please add your Firebase client-side configuration to your environment variables to enable authentication.</p>
           </div>
        </div>
    )
  }

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {user ? <AppLayout>{children}</AppLayout> : children}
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
