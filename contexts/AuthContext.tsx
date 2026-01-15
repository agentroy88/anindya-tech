import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  subscribe: () => Promise<boolean>;
  buyProduct: (productId: string) => Promise<boolean>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load from local storage for persistence simulation
  useEffect(() => {
    const storedUser = localStorage.getItem('anindya_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    // Mock Login
    const mockUser: User = {
      id: 'u123',
      name: email.split('@')[0],
      email: email,
      role: email.includes('admin') ? UserRole.ADMIN : UserRole.USER,
      isPremium: false,
      purchasedProducts: []
    };
    setUser(mockUser);
    localStorage.setItem('anindya_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('anindya_user');
  };

  const subscribe = async (): Promise<boolean> => {
    // Simulate Razorpay Payment Delay
    return new Promise((resolve) => {
      setTimeout(() => {
        if (user) {
          const updatedUser = { ...user, isPremium: true };
          setUser(updatedUser);
          localStorage.setItem('anindya_user', JSON.stringify(updatedUser));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1500);
    });
  };

  const buyProduct = async (productId: string): Promise<boolean> => {
    // Simulate Razorpay One-time Payment
    return new Promise((resolve) => {
      setTimeout(() => {
        if (user) {
          const updatedUser = { 
            ...user, 
            purchasedProducts: [...user.purchasedProducts, productId] 
          };
          setUser(updatedUser);
          localStorage.setItem('anindya_user', JSON.stringify(updatedUser));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1500);
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      subscribe, 
      buyProduct,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};