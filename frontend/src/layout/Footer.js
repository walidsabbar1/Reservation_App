import { Link } from "react-router-dom";
// Footer.jsx
import React from 'react';

export const Footer = () => {
  return (
    <footer id="newsletter">
      <div className="container">
        
        <div className="row">
          <div className="col-lg-3">
            <div className="footer-widget">
              <h4>Contact Us</h4>
              <p>Casablanca - Belvedere</p>
              <p><a href="#">010-020-0340</a></p>
              <p><a href="#">LDL@gmail.com</a></p>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="footer-widget">
              <h4>About Us</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Testimonials</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Testimonials</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="footer-widget">
              <h4>Useful Links</h4>
              <ul>
                <li><Link to="/admin-login">Admin Dashboard</Link></li>
                <li><a href="#">App Engine</a></li>
                <li><a href="#">Programming</a></li>
                <li><a href="#">Development</a></li>
                <li><a href="#">App News</a></li>
              </ul>
              <ul>
                <li><a href="#">App Dev Team</a></li>
                <li><a href="#">Digital Web</a></li>
                <li><a href="#">Normal Apps</a></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="footer-widget">
              <h4>About Our Company</h4>
              <div className="logo">
                <img src="assets/images/white-logo.png" alt="" />
              </div>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.</p>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="copyright-text">
              <p>Copyright © 2022 Chain App Dev Company. All Rights Reserved. 
            <br />Design: <a href="https://templatemo.com/" target="_blank" title="css templates" rel="noreferrer">TemplateMo</a></p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

