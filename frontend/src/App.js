import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import API from "./components/Api";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from './pages/AdminUsers';
import AdminHome from "./pages/AdminHome";
import AdminAdmins from "./pages/AdminAdmins";
import Testuser from "./pages/Testuser";
import Testadmin from "./pages/Testadmin";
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
// khadija 27
import Profile from "./pages/Profile";
import AdminProfile from "./pages/AdminProfile";
import LocalDetails from "./pages/LocalDetails";



import PaymentModal from "./pages/PaymentModal";












//end khadija 43
//imad 44

import FAQs from "./pages/FAQs";
import QRLogin from "./pages/qrlogin";
import GererCategory from "./pages/GererCategory";
import GererLocaux from "./pages/GererLocaux";



























// end imad 69
//walid 70

import Reservations from "./pages/Reservation";
import Invoices from "./pages/Facture";
import Booking from "./pages/Booking";
























//walid end 98

function App() {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check user auth
        const userToken = localStorage.getItem('token');
        if (userToken) {
          const response = await API.get('/user', {
            headers: { Authorization: `Bearer ${userToken}` }
          });
          setUser(response.data);
        }

        // Check admin auth
        const adminToken = localStorage.getItem('adminToken');
        if (adminToken) {
          const response = await API.get('/admin/user', {
            headers: { Authorization: `Bearer ${adminToken}` }
          });
          setAdmin(response.data);
        }
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('adminToken');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogin = async (credentials) => {
    try {
      const response = await API.post('/login', credentials);
      localStorage.setItem('token', response.data.token);
      setUser(response.data.user);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const handleAdminLogin = async (credentials) => {
  try {
    const response = await API.post('/admin/login', credentials);
    
    // Make sure this matches your API response structure
    if (response.data && response.data.token) {
      localStorage.setItem('adminToken', response.data.token);
      setAdmin(response.data.admin || response.data.user); // Some APIs return 'user' instead of 'admin'
      return true;
    }
    return false;
  } catch (error) {
    console.error('Admin login error:', error.response?.data || error.message);
    return false;
  }
};

  const handleLogout = async () => {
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
       window.location.href = '/'; 
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (loading) {
    return <div></div>;
  }


















































































































  return (
    <>
      <AppContent 
        user={user} 
        admin={admin}
        onLogin={handleLogin}
        onAdminLogin={handleAdminLogin}
        onLogout={handleLogout} 
      />
    </>
  );
}

function AppContent({ user, admin, onLogin, onAdminLogin, onLogout }) {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");
  return (
    <>
      {!hideLayout && <Header user={user} onLogout={onLogout} />}
      <Routes>
        {/* imad code 320 */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={onLogin} />} />
        
        <Route 
          path="/testuser" 
          element={
            <ProtectedRoute user={user} requiredRole="user">
              <Testuser />
            </ProtectedRoute>
          } 
        />
        <Route path="/faqs"element={<FAQs />}/>
        




































        {/*end imad code 372 */}

        {/* khadija code 374 */}
        <Route 
          path="/admin-login" 
          element={<AdminLogin onAdminLogin={onAdminLogin} />} 
        />
        
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute user={user} admin={admin} requiredRole="admin">
              <AdminDashboard admin={admin} onLogout={onLogout} />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminHome />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="admins" element={<AdminAdmins />} />
          <Route path="profile"  element={<AdminProfile admin={admin}/>} />
          <Route path="gerercategories" element={<GererCategory />} />
          <Route path="gererlocaux" element={<GererLocaux admin={admin} />} />
        </Route>
        <Route 
          path="/testadmin" 
          element={
            <ProtectedRoute user={admin} requiredRole="admin">
              <Testadmin />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/testlocaldetails" 
          element={
              <LocalDetails />
          } 
        />

        <Route path="/localdetails/:id" element={<LocalDetails />} />

        <Route path="/locals/:id" element={<LocalDetails />} />

        
        













































        {/* khadija code 446 */}
        {/* walid code 447 */}

        <Route 
          path="/profile" 
          element={
            <ProtectedRoute user={user} requiredRole="user">
              <Profile />
            </ProtectedRoute>
          } 
        />
  
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/factures" element={<Invoices />} />
        <Route path="/Booking" element={<Booking />} />





























        {/* walid code 487 */}
        
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

function ProtectedRoute({ children, user, admin, requiredRole }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (requiredRole === 'admin') {
      if (!admin) {
        navigate('/admin-login', { state: { from: location } });
      }
    } else {
      if (!user) {
        navigate('/login', { state: { from: location } });
      }
    }
  }, [user, admin, requiredRole, navigate, location]);

  if ((requiredRole === 'admin' && !admin) || (requiredRole !== 'admin' && !user)) {
    return null; 
  }

  return children;
}

export default App;