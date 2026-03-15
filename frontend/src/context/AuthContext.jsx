import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('esmart_user');
      if (!stored) return null;
      const parsed = JSON.parse(stored);
      // Ensure it's a valid user object with a role
      return (parsed && parsed.role) ? parsed : null;
    } catch { 
      localStorage.removeItem('esmart_user');
      return null; 
    }
  });

  const login = useCallback((userData, token) => {
    console.log('AuthContext: Logging in...', { userData });
    const role = userData.role || 'student'; // Fallback
    const fullUser = { ...userData, token, role };
    localStorage.setItem('esmart_user', JSON.stringify(fullUser));
    localStorage.setItem('esmart_token', token);
    setUser(fullUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('esmart_user');
    localStorage.removeItem('esmart_token');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
