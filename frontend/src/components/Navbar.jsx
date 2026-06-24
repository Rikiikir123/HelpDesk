import React from 'react';
import { Link } from 'react-router-dom';

import logo_small from '../assets/logo_small.svg'; 


export default function Navbar({ home = '/login' }) {
  return (
    <nav className="login-nav">
      <Link to={home} className="nav-logo-wrap">
        <img src={logo_small} alt="HelpDesk Logo" className="nav-icon" />
        <span className="nav-brand">HelpDesk</span>
      </Link>
      <div className="nav-links">
        <Link to={home}>Home</Link>
        <Link to="/support">Support</Link>
      </div>
    </nav>
  );
}