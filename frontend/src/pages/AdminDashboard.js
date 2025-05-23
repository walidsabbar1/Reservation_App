import '../assets/css/admin.css'; 
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'boxicons';

const AdminDashboard = () => {
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notificationMenuOpen, setNotificationMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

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

  return (
    <div className={`admin-container ${darkMode ? 'dark' : ''}`}>
      {/* SIDEBAR */}
      <section id="sidebar" className={sidebarHidden ? 'hide' : ''}>
        <Link to="/admin" className="brand">
          <i className='bx bxs-smile bx-lg'></i>
          <span className="text">AdminHub</span>
        </Link>
        <ul className="side-menu top">
          <li className="active">
            <Link to="/admin">
              <i className='bx bxs-dashboard bx-sm'></i>
              <span className="text">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/store">
              <i className='bx bxs-shopping-bag-alt bx-sm'></i>
              <span className="text">My Store</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/analytics">
              <i className='bx bxs-doughnut-chart bx-sm'></i>
              <span className="text">Analytics</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/messages">
              <i className='bx bxs-message-dots bx-sm'></i>
              <span className="text">Message</span>
            </Link>
          </li>
          <li>
            <Link to="/admin/team">
              <i className='bx bxs-group bx-sm'></i>
              <span className="text">Team</span>
            </Link>
          </li>
        </ul>
        <ul className="side-menu bottom">
          <li>
            <Link to="/admin/settings">
              <i className='bx bxs-cog bx-sm bx-spin-hover'></i>
              <span className="text">Settings</span>
            </Link>
          </li>
          <li>
            <Link to="/logout" className="logout">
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
            <img src="https://placehold.co/600x400/png" alt="Profile" />
          </Link>
          <div className={`profile-menu ${profileMenuOpen ? 'show' : ''}`}>
            <ul>
              <li><Link to="/admin/profile">My Profile</Link></li>
              <li><Link to="/admin/settings">Settings</Link></li>
              <li><Link to="/logout">Log Out</Link></li>
            </ul>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main>
          <div className="head-title">
            <div className="left">
              <h1>Dashboard</h1>
              <ul className="breadcrumb">
                <li>
                  <Link to="/admin">Dashboard</Link>
                </li>
                <li><i className='bx bx-chevron-right'></i></li>
                <li>
                  <Link className="active" to="/admin">Home</Link>
                </li>
              </ul>
            </div>
            <Link to="#" className="btn-download">
              <i className='bx bxs-cloud-download bx-fade-down-hover'></i>
              <span className="text">Get PDF</span>
            </Link>
          </div>

          <ul className="box-info">
            <li>
              <i className='bx bxs-calendar-check'></i>
              <span className="text">
                <h3>1020</h3>
                <p>New Order</p>
              </span>
            </li>
            <li>
              <i className='bx bxs-group'></i>
              <span className="text">
                <h3>2834</h3>
                <p>Visitors</p>
              </span>
            </li>
            <li>
              <i className='bx bxs-dollar-circle'></i>
              <span className="text">
                <h3>N$2543.00</h3>
                <p>Total Sales</p>
              </span>
            </li>
          </ul>

          <div className="table-data">
            <div className="order">
              <div className="head">
                <h3>Recent Orders</h3>
                <i className='bx bx-search'></i>
                <i className='bx bx-filter'></i>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Date Order</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <img src="https://placehold.co/600x400/png" alt="User" />
                      <p>Micheal John</p>
                    </td>
                    <td>18-10-2021</td>
                    <td><span className="status completed">Completed</span></td>
                  </tr>
                  {/* Other table rows... */}
                </tbody>
              </table>
            </div>
            <div className="todo">
              <div className="head">
                <h3>Todos</h3>
                <i className='bx bx-plus icon'></i>
                <i className='bx bx-filter'></i>
              </div>
              <ul className="todo-list">
                <li className="completed">
                  <p>Check Inventory</p>
                  <i className='bx bx-dots-vertical-rounded'></i>
                </li>
                {/* Other todo items... */}
              </ul>
            </div>
          </div>
        </main>
      </section>
    </div>
  );
};

export default AdminDashboard;