import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = [
  {
    id: 1,
    email: 'demo@logitrans.com',
    password: 'demo123',
    name: 'John Carter',
    role: 'Admin',
    company: 'LogiTrans USA',
    avatar: 'JC',
  },
  {
    id: 2,
    email: 'driver@logitrans.com',
    password: 'driver123',
    name: 'Mike Rodriguez',
    role: 'Driver',
    company: 'LogiTrans USA',
    avatar: 'MR',
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('lt_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const found = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      const { password: _, ...safe } = found;
      setUser(safe);
      localStorage.setItem('lt_user', JSON.stringify(safe));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password.' };
  };

  const register = (data) => {
    const exists = DEMO_USERS.find((u) => u.email === data.email);
    if (exists) return { success: false, error: 'Email already registered.' };
    const newUser = {
      id: Date.now(),
      email: data.email,
      name: data.name,
      role: data.role || 'Dispatcher',
      company: data.company || 'My Company',
      avatar: data.name.slice(0, 2).toUpperCase(),
    };
    setUser(newUser);
    localStorage.setItem('lt_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lt_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
