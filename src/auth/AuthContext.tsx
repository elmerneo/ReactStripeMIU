import { createContext, useContext, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();

  // --- CAMBIO CLAVE N° 1 ---
  // Al iniciar, leemos el estado desde localStorage.
  // Si 'isAuth' es 'true' en localStorage, el usuario ya está logueado.
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuth') === 'true'
  );

  const login = () => {
    // --- CAMBIO CLAVE N° 2 ---
    // Al hacer login, guardamos el estado en localStorage.
    localStorage.setItem('isAuth', 'true');
    setIsAuthenticated(true);
    // (Opcional) Redirigimos al dashboard al hacer login
    navigate('/');
  };

  const logout = () => {
    // --- CAMBIO CLAVE N° 3 ---
    // Al cerrar sesión, limpiamos localStorage.
    localStorage.removeItem('isAuth');
    setIsAuthenticated(false);
    // (Opcional) Redirigimos al login al cerrar sesión
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};