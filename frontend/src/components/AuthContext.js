import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from './Api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check user auth
        const userToken = localStorage.getItem('token');
        if (userToken) {
          const res = await API.get('/user', {
            headers: { Authorization: `Bearer ${userToken}` }
          });
          setUser(res.data);
        }

        // Check admin auth
        const adminToken = localStorage.getItem('adminToken');
        if (adminToken) {
          const res = await API.get('/admin/user', {
            headers: { Authorization: `Bearer ${adminToken}` }
          });
          setAdmin(res.data);
        }
      } catch (err) {
        localStorage.removeItem('token');
        localStorage.removeItem('adminToken');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const response = await API.post('/login', credentials);
      localStorage.setItem('token', response.data.token);
      setUser(response.data.user);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const loginAdmin = async (credentials) => {
    try {
      const response = await API.post('/admin/login', credentials);
      localStorage.setItem('adminToken', response.data.token);
      setAdmin(response.data.admin);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (user) {
        await API.post('/logout');
        localStorage.removeItem('token');
        setUser(null);
      }
      if (admin) {
        await API.post('/admin/logout');
        localStorage.removeItem('adminToken');
        setAdmin(null);
      }
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, admin, login, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}