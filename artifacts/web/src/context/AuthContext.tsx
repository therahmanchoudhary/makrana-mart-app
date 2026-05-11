import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "buyer" | "seller" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  businessName?: string;
  gstNumber?: string;
  location?: string;
  isVerified: boolean;
  membershipPlan?: "free" | "silver" | "gold" | "platinum";
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  businessName?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS: User[] = [
  {
    id: "buyer_1",
    name: "Rahul Sharma",
    email: "buyer@demo.com",
    phone: "+91 9876543210",
    role: "buyer",
    location: "Delhi",
    isVerified: true,
  },
  {
    id: "seller_1",
    name: "Ramesh Marble Works",
    email: "seller@demo.com",
    phone: "+91 9876543211",
    role: "seller",
    businessName: "Ramesh Marble Works",
    gstNumber: "08AABCU9603R1ZX",
    location: "Makrana, Rajasthan",
    isVerified: true,
    membershipPlan: "gold",
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("@makrana_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    const found = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setUser(found);
      localStorage.setItem("@makrana_user", JSON.stringify(found));
      return true;
    }
    return false;
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      businessName: data.businessName,
      location: "",
      isVerified: false,
      membershipPlan: "free",
    };
    setUser(newUser);
    localStorage.setItem("@makrana_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("@makrana_user");
  };

  const updateUser = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem("@makrana_user", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
