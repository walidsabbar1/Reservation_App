import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import API from "../components/Api";
import { useState } from "react";

export const Header = () => {
  return (
    <header className="header-area header-sticky wow slideInDown" data-wow-duration="0.75s" data-wow-delay="0s">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              {/* ***** Logo Start ***** */}
              <a href="/" className="logo">
                <img src="..assets/images/logo.png" alt="Hackathon" />
              </a>
              {/* ***** Logo End ***** */}
              {/* ***** Menu Start ***** */}
              <ul className="nav">
                <li className="scroll-to-section"><a href="#top" className="active">Home</a></li>
                <li className="scroll-to-section"><a href="#services">Services</a></li>
                <li className="scroll-to-section"><a href="#about">About</a></li>
                <li className="scroll-to-section"><a href="#pricing">Pricing</a></li>
                <li className=""><a href="/login">Newsletter</a></li>
                <li><div className="gradient-button"><a id="modal_trigger" href="/login"><i className="fa fa-sign-in-alt"></i> Sign In Now</a></div></li> 
              </ul>        
              <a className='menu-trigger'>
                  <span>Menu</span>
              </a>
              {/* ***** Menu End ***** */}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

