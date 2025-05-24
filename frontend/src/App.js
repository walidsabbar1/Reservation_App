import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react"; import { useNavigate } from "react-router-dom";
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
import '@fortawesome/fontawesome-free/css/solid.min.css'; // For solid icons (fa-check, fa-user, etc.)
import '@fortawesome/fontawesome-free/css/regular.min.css'; // For regular icons (far-*)
import '@fortawesome/fontawesome-free/css/brands.min.css'; // For brand icons (fa-github, fa-twitter, etc.)
// khadija code 10





























// end khadija code 43
// imad code 44
import Testuser from "./pages/Testuser";
import Testadmin from "./pages/Testadmin";

























// end imad code 67
// anass code 68




















// end anass code 88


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
      <Header user={user} onLogout={handleLogout} />
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/register"element={<ProtectedRoute required="admin"> <Dashboard /> </ProtectedRoute>} />
        <Route path="/login" element={<Login setUser={setUser} />} /> */}
        {/* // khadija code 177*/}
        























        {/* // end khadija code 198 */}
        {/* // imad code 199 */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setUser={setUser} setToken={setToken} />} />
          
          {/* Protected user routes */}
          <Route path="/testuser" element={
            <ProtectedRoute required="user">
              <Testuser />
            </ProtectedRoute>
          } />
          
          {/* Protected admin routes */}
          <Route path="/testadmin" element={
            <ProtectedRoute required="admin">
              <Testadmin />
            </ProtectedRoute>
          } />
























        {/* // end imad code 228*/}
        {/* // anass code 229*/}
       
























        {/* // end anass code 255*/}


      </Routes>
      <Footer />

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