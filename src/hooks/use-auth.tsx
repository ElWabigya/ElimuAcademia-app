"use client";

import React, { createContext, useContext, useState } from 'react';
import type { User } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
  session: string | null; // session is kept for potential future use but is not active
}) => {
  // Default to no user and not loading, as auth is not required.
  const [user] = useState<User | null>(null);
  const [loading] = useState(false);

  const logout = async () => {
    // Placeholder for future implementation
    console.log("Logout functionality can be implemented here.");
  };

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
