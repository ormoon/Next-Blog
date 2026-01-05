"use client";

import { fetchMe } from "@/lib/auth";
import { createContext, useContext, useEffect, useState } from "react";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ Children }: { Children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const logOutUser = async () => {
    // Implement your logout logic here
    // await logout();
    setUser(null);
  };

  useEffect(() => {
    fetchMe()
      .then((fetchedUser) => setUser(fetchedUser))
      .catch((error) => {
        setUser(null);
        console.error("Error fetching user:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, logOutUser }}>
      {Children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
