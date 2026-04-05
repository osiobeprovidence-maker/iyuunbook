import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'normal' | 'professional' | 'organization';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
};

interface AuthContextType {
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  upgradeAccount: (type: 'individual' | 'organization') => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, name?: string) => {
    setUser({
      id: 'u1',
      name: name || email.split('@')[0],
      email,
      role: 'normal',
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    });
  };

  const logout = () => setUser(null);

  const upgradeAccount = (type: 'individual' | 'organization') => {
    if (user) {
      setUser({ ...user, role: type === 'individual' ? 'professional' : 'organization' });
    }
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, upgradeAccount, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
