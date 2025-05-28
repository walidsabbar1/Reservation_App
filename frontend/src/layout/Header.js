import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from '../assets/images/ldl-logo.png';
import '../assets/css/Header.css';

export const Header = ({ user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  }; 

  const handleLogout = () => {
    onLogout();

  };

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header-area header-sticky ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <Link to="/" className="logo">
                <img src={logo} alt="Location des Locaux" style={{height: "70px",marginTop:"10px", marginLeft:"20px"}} />
              </Link>

              {/* Mobile Menu Button */}
              <a className="menu-trigger" onClick={toggleMenu}>
                <span>Menu</span>
              </a>





              {/* Navigation Menu */}
              <ul className={`nav ${menuOpen ? "show" : ""}`}>
                <li className="scroll-to-section"><Link to="/" className="active">Accueil</Link></li>
                <li className="scroll-to-section"><Link to="/Booking">Reserver un local</Link></li>

                {user && (
                  <>
                    <li className="scroll-to-section"><Link to="/reservations">Mes reservation</Link></li>
                    <li className="scroll-to-section"><Link to="/factures">Mes factures</Link></li>
                  </>
                )}

                <li><Link to="/faqs">Faqs</Link></li>
                
                {user ? (
                  <li className="user-actions">
                    <Link to="/profile" className="profile-icon" title="Profil">
                      <i className="fa-solid fa-user"></i>
                      <span className="user-name">{user.prenom} {user.name}</span>
                    </Link>
                    <button onClick={handleLogout} className="logout-icon" title="Déconnexion">
                      <i className="fa-solid fa-right-from-bracket"></i>
                    </button>
                  </li>
                ) : (
                  <>
                    
                    <li>
                      <div className="gradient-button">
                        <Link to="/login">
                          <i className="fa fa-sign-in-alt"></i> Connexion
                        </Link>
                      </div>
                    </li>
                    <li className="signup-link">
                      <Link to="/register">S'inscrire</Link>
                    </li>
                  </>
                )}
              </ul>        
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};