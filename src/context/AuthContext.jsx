import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = [
  { id: 1, username: 'estudiante1', password: '1234', nombre: 'Carlos Quispe',    rol: 'estudiante', avatar: '🌱' },
  { id: 2, username: 'docente1',    password: '1234', nombre: 'Prof. Ana Torres', rol: 'docente',    avatar: '🌿' },
  { id: 3, username: 'admin',       password: '1234', nombre: 'Administrador',    rol: 'admin',      avatar: '🌳' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = async (username, password) => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    const found = DEMO_USERS.find(u => u.username === username && u.password === password);
    if (found) {
      setUser(found);
      setLoading(false);
      return { ok: true, rol: found.rol };
    }
    setError('Usuario o contraseña incorrectos.');
    setLoading(false);
    return { ok: false };
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);