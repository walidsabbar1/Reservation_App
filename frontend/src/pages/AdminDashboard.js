import '../assets/css/admin.css'; 
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';

const AdminDashboard = ({ admin, onLogout }) => {
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notificationMenuOpen, setNotificationMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const location = useLocation();

  // Get the current path to determine active link
  const currentPath = location.pathname;

  // Handle window resize for sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 576) {
        setSidebarHidden(true);
      } else {
        setSidebarHidden(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarHidden(!sidebarHidden);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Toggle notification menu
  const toggleNotificationMenu = () => {
    setNotificationMenuOpen(!notificationMenuOpen);
    if (profileMenuOpen) setProfileMenuOpen(false);
  };

  // Toggle profile menu
  const toggleProfileMenu = () => {
    setProfileMenuOpen(!profileMenuOpen);
    if (notificationMenuOpen) setNotificationMenuOpen(false);
  };

  // Close menus when clicking outside
  const closeMenus = () => {
    setNotificationMenuOpen(false);
    setProfileMenuOpen(false);
  };

  // Function to check if a link is active
  const isActive = (path) => {
    return currentPath === path || 
           (path !== '/admin' && currentPath.startsWith(path));
  };
const navigate = useNavigate();
const handleLogout = () => {
    onLogout();
    navigate('/admin-login');
  };
  return (
    <div className={`admin-container ${darkMode ? 'dark' : ''}`}>
      {/* SIDEBAR */}
      <section id="sidebar" className={sidebarHidden ? 'hide' : ''}>
        <Link to="/admin" className="brand">
          <i className='bx bxs-smile bx-lg'></i>
          <span className="text">AdminHub</span>
        </Link>
        <ul className="side-menu top">
          <li className={isActive('/admin') ? 'active' : ''}>
            <Link to="/admin">
              <i className='bx bxs-dashboard bx-sm'></i>
              <span className="text">Dashboard</span>
            </Link>
          </li>
          <li className={isActive('/admin/store') ? 'active' : ''}>
            <Link to="/admin/store">
              <i className='bx bxs-shopping-bag-alt bx-sm'></i>
              <span className="text">My Store</span>
            </Link>
          </li>
          <li className={isActive('/admin/analytics') ? 'active' : ''}>
            <Link to="/admin/analytics">
              <i className='bx bxs-doughnut-chart bx-sm'></i>
              <span className="text">Analytics</span>
            </Link>
          </li>
          <li className={isActive('/admin/messages') ? 'active' : ''}>
            <Link to="/admin/messages">
              <i className='bx bxs-message-dots bx-sm'></i>
              <span className="text">Message</span>
            </Link>
          </li>
          <li className={isActive('/admin/users') ? 'active' : ''}>
            <Link to="/admin/users">
              <i className='bx bxs-group bx-sm'></i>
              <span className="text">utilisateurs</span>
            </Link>
          </li>
          <li className={isActive('/admin/admins') ? 'active' : ''}>
            <Link to="/admin/admins">
              <i className='bx bxs-user-account bx-sm'></i>
              <span className="text">Administrateurs</span>
            </Link>
          </li>
          <li className={isActive('/admin/admins') ? 'active' : ''}>
            <Link to="/admin/gerercategories">
              <i className='bx bxs-user-account bx-sm'></i>
              <span className="text">Gerer Categories</span>
            </Link>
          </li>
          <li className={isActive('/admin/admins') ? 'active' : ''}>
            <Link to="/admin/gererlocaux">
              <i className='bx bxs-user-account bx-sm'></i>
              <span className="text">Gerer Locaux</span>
            </Link>
          </li>
        </ul>
        <ul className="side-menu bottom">
          <li className={isActive('/admin/settings') ? 'active' : ''}>
            <Link to="/admin/settings">
              <i className='bx bxs-cog bx-sm bx-spin-hover'></i>
              <span className="text">Settings</span>
            </Link>
          </li>
          <li>
            <Link to="/" onClick={handleLogout} className="logout">
              <i className='bx bx-power-off bx-sm bx-burst-hover'></i>
              <span className="text">Logout</span>
            </Link>
          </li>
        </ul>
      </section>

      {/* CONTENT */}
      <section id="content">
        {/* NAVBAR */}
        <nav>
          <i className='bx bx-menu bx-sm' onClick={toggleSidebar}></i>
          <Link to="#" className="nav-link">Categories</Link>
          <form action="#">
            <div className="form-input">
              <input type="search" placeholder="Search..." />
              <button type="submit" className="search-btn"><i className='bx bx-search'></i></button>
            </div>
          </form>
          <input 
            type="checkbox" 
            className="checkbox" 
            id="switch-mode" 
            hidden 
            checked={darkMode}
            onChange={toggleDarkMode}
          />
          <label className="swith-lm" htmlFor="switch-mode">
            <i className="bx bxs-moon"></i>
            <i className="bx bx-sun"></i>
            <div className="ball"></div>
          </label>

          {/* Notification Bell */}
          <Link to="#" className="notification" onClick={toggleNotificationMenu}>
            <i className='bx bxs-bell bx-tada-hover'></i>
            <span className="num">8</span>
          </Link>
          <div className={`notification-menu ${notificationMenuOpen ? 'show' : ''}`}>
            <ul>
              <li>New message from John</li>
              <li>Your order has been shipped</li>
              <li>New comment on your post</li>
              <li>Update available for your app</li>
              <li>Reminder: Meeting at 3PM</li>
            </ul>
          </div>

          {/* Profile Menu */}
          <Link to="#" className="profile" onClick={toggleProfileMenu}>
            <img src={`https://ui-avatars.com/api/?name=${admin.nom}+${admin.prenom}&background=random`} alt="Profile" />
          </Link>
          <div className={`profile-menu ${profileMenuOpen ? 'show' : ''}`}>
            <ul>
              <li><Link to="/admin/profile">My Profile</Link></li>
              <li><Link to="/admin/settings">Settings</Link></li>
              <li><Link to="/" onClick={handleLogout}>Log Out</Link></li>
            </ul>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main>
  

  <Outlet />
</main>
      </section>
    </div>
  );
};

export default AdminDashboard;