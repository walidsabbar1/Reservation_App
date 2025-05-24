
import { useState, useEffect } from "react"; import { useNavigate } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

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



function AppContent({  user, setUser, setToken}) {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");
  const navigate = useNavigate();

  const handleLogout = async () => {
  try {
    const userToken = localStorage.getItem('userToken');
    const adminToken = localStorage.getItem('adminToken');
    const token = userToken || adminToken;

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
  
    navigate('/login');
    
  } catch (err) {
    console.error('Logout error:', err);
    localStorage.removeItem('userToken');
    localStorage.removeItem('adminToken');
    setUser(null);
    setToken(null);
    navigate('/login');
  }
};
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  














  
  
  
  return (
    <>
      {!hideLayout && <Header user={user} onLogout={handleLogout}  />}
      <Routes>
      {/* // imad code 199 */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setUser={setUser} setToken={setToken} />} />
          <Route path="/testuser" element={<ProtectedRoute required="user"> <Testuser /> </ProtectedRoute>} />
          <Route path="/testadmin" element={ <ProtectedRoute required="admin"> <Testadmin /> </ProtectedRoute> } />
            
            
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
                                           
        {/* // end imad code 223*/}                                   
        {/* // khadija code 224*/}
        <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<AdminHome />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/admins" element={<AdminAdmins />} />          
        </Route>          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
          
      {/* // end khadija code 258*/}
      {/* // walid code 259*/}























      {/* // end walid code 283*/}
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [authChecked, setAuthChecked] = useState(false); 

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userToken = localStorage.getItem('userToken');
        const adminToken = localStorage.getItem('adminToken');
        const token = userToken || adminToken;

        if (token) {
          const response = await API.get('/user', {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          setUser(response.data);
          setToken(token);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem('userToken');
        localStorage.removeItem('adminToken');
      } finally {
        setAuthChecked(true); 
      }
    };

    checkAuth();
  }, []);



  return (
    <Router>
      <AppContent user={user}
  setUser={setUser}
  setToken={setToken}/>

    </Router>

    
  );
  
}

  
  

 
 

const ProtectedRoute = ({ children, required }) => {
  const navigate = useNavigate();
  const [authStatus, setAuthStatus] = useState('checking');

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const token = localStorage.getItem('userToken') || localStorage.getItem('adminToken');
        
        if (!token) {
          setAuthStatus('unauthenticated');
          return;
        }

        const response = await API.get('/verify-token', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.user && response.data.user.role === required) {
          setAuthStatus('authenticated');
        } else {
          setAuthStatus('unauthenticated');
        }
      } catch (err) {
        setAuthStatus('unauthenticated');
      }
    };

    verifyAuth();
  }, [required]);

  if (authStatus === 'checking') {
    return <div>Loading...</div>;
  }

  if (authStatus === 'unauthenticated') {
    navigate('/login');
    return null;
  }

  return children;
};