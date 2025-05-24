import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react"; import { useNavigate } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import Home from "./pages/Home"; import API from "./components/Api";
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

// khadija code 23
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from './pages/AdminUsers';
import AdminHome from "./pages/AdminHome";
import AdminAdmins from "./pages/AdminAdmins";

















// end khadija code 45
// Imad code 46

import Testuser from "./pages/Testuser";
import Testadmin from "./pages/Testadmin";

























// end Imad code 75
// walid code 76





























// walid code 106



function AppContent({ user, setUser }) {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  return (
    <>
      {!hideLayout && <Header user={user} />}
      <Routes>
      {/* // imad code 155 */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setUser={setUser} setToken={setToken} />} />
          <Route path="/testuser" element={<ProtectedRoute required="user"> <Testuser /> </ProtectedRoute>} />
          <Route path="/testadmin" element={ <ProtectedRoute required="admin"> <Testadmin /> </ProtectedRoute> } />
            
            
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
        {/* // end imad code 179*/}                                   
        {/* // khadija code 180*/}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<AdminHome />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/admins" element={<AdminAdmins />} />          
        </Route>          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
      {/* // end khadija code 214*/}
      {/* // walid code 215*/}























      {/* // end walid code 239*/}
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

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
      <AppContent user={user} setUser={setUser} />

    </Router>

    
  );
  
}

  
  

 
 

const ProtectedRoute = ({ children, required }) => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('userToken');
        
        if (!token) {
          setIsAuthenticated(false);
          return;
        }

        // Verify token with backend
        const response = await API.get('/verify-token', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.data.user) {
          setIsAuthenticated(true);
          setUserType('user');
        } else {
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Auth verification error:', err);
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, [required]);

  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  // hna tatzid ano la kan admin ra atsefto l login d admin w la kan user ra atsefto l login d user
  if ((required === 'admin' && userType !== 'admin') || 
      (required === 'user' && userType !== 'user')) {
    navigate('/');
    return null;
  }

  return children;
};