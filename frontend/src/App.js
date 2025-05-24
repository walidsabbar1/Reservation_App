import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { Header } from "./layout/Header";
import { Footer } from "./layout/Footer";
import Home from "./pages/Home";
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

// khadija code 21
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from './pages/AdminUsers';
import AdminHome from "./pages/AdminHome";
import AdminAdmins from "./pages/AdminAdmins";

















// khadija code 43
// Imad code 44



























// Imad code 72
// walid code 73


























// walid code 100

function AppContent({ user, setUser }) {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");

















































  return (
    <>
      {!hideLayout && <Header user={user} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        {/* // khadija code 161*/}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<AdminHome />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/admins" element={<AdminAdmins />} />
        </Route>







        {/* // end khadija code 174*/}
        {/* // imad code 175*/}



















        {/* // end imad code 195*/}
        {/* // walid code 196*/}















      {/* // end walid code 212*/}
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  return (
    <Router>
      <AppContent user={user} setUser={setUser} />
    </Router>
  );
}
