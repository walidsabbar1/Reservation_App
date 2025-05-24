import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate, Outlet, useNavigate } from "react-router-dom";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import Home from "./pages/Home";
import API from "./components/Api";
import Register from "./pages/Register";
import Login from "./pages/Login";
import axios from "axios";
import '@fortawesome/fontawesome-free/css/all.min.css';
import './assets/css/templatemo-chain-app-dev.css';
import './assets/css/animated.css';
import './assets/css/owl.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'jquery';  
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/regular.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';

// Import your pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from './pages/AdminUsers';
import AdminHome from "./pages/AdminHome";
import AdminAdmins from "./pages/AdminAdmins";
import Testuser from "./pages/Testuser";
import Testadmin from "./pages/Testadmin";

function AppContent({ user, setUser, token, setToken }) {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('userToken') || localStorage.getItem('adminToken');
      if (token) {
        await API.post('/logout', {}, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      }
      
      localStorage.removeItem('userToken');
      localStorage.removeItem('adminToken');
      setUser(null);
      setToken(null);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <>
      {!hideLayout && <Header user={user} onLogout={handleLogout} />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={
          user ? <Navigate to="/" replace /> : <Login setUser={setUser} setToken={setToken} />
        } />
        <Route path="/register" element={
          user ? <Navigate to="/" replace /> : <Register />
        } />

        {/* Protected User Routes */}
        <Route element={<ProtectedRoute required="user" />}>
          <Route path="/testuser" element={<Testuser />} />
        </Route>

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute required="admin" />}>
          <Route path="/testadmin" element={<Testadmin />} />
        </Route>

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={<ProtectedRoute required="admin" />}>
          <Route index element={<AdminHome />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="admins" element={<AdminAdmins />} />
        </Route>
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

const ProtectedRoute = ({ children, required }) => {
  const navigate = useNavigate();
  const [authState, setAuthState] = useState({
    isAuthenticated: null,
    userType: null
  });

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userToken = localStorage.getItem('userToken');
        const adminToken = localStorage.getItem('adminToken');
        const token = userToken || adminToken;

        if (!token) {
          setAuthState({ isAuthenticated: false, userType: null });
          return;
        }

        // Verify token with backend
        const response = await API.get('/verify-token', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.data.user) {
          setAuthState({
            isAuthenticated: true,
            userType: adminToken ? 'admin' : 'user'
          });
        } else {
          setAuthState({ isAuthenticated: false, userType: null });
        }
      } catch (err) {
        console.error('Auth verification error:', err);
        setAuthState({ isAuthenticated: false, userType: null });
      }
    };

    checkAuth();
  }, []);

  if (authState.isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  if (!authState.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if ((required === 'admin' && authState.userType !== 'admin') || 
      (required === 'user' && authState.userType !== 'user')) {
    return <Navigate to="/" replace />;
  }

  return children ? children : <Outlet />;
};

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const userToken = localStorage.getItem('userToken');
      const adminToken = localStorage.getItem('adminToken');
      
      if (userToken || adminToken) {
        try {
          const response = await API.get('/user', {
            headers: {
              Authorization: `Bearer ${userToken || adminToken}`
            }
          });
          setUser(response.data);
          setToken(userToken || adminToken);
        } catch (error) {
          console.error("Session validation failed:", error);
          localStorage.removeItem('userToken');
          localStorage.removeItem('adminToken');
        }
      }
    };

    checkAuth();
  }, []);

  return (
    <Router>
      <AppContent user={user} setUser={setUser} token={token} setToken={setToken} />
    </Router>
  );
}