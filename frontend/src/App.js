import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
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
import '@fortawesome/fontawesome-free/css/solid.min.css'; // For solid icons (fa-check, fa-user, etc.)
import '@fortawesome/fontawesome-free/css/regular.min.css'; // For regular icons (far-*)
import '@fortawesome/fontawesome-free/css/brands.min.css'; // For brand icons (fa-github, fa-twitter, etc.)
// khadija code 10





























// end khadija code 43
// imad code 44


























// end imad code 67
// anass code 68




















// end anass code 88


export default function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

 



































  return (
    <Router>
      <Header user={user}  />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        {/* // khadija code 177*/}
        























        {/* // end khadija code 198 */}
        {/* // imad code 199 */}
        
























        {/* // end imad code 228*/}
        {/* // anass code 229*/}
       
























        {/* // end anass code 255*/}


      </Routes>
      <Footer />
    </Router>
  );
}
