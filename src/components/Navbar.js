import React, { useState } from "react";
import { Link } from "react-router-dom";
import useScrollToContact from "../hooks/useScrollToContact";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollToContact = useScrollToContact();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleContactClick = (e) => {
    closeMenu();
    scrollToContact(e);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          {/* <div className="logo-icon">IT</div>
          <span>InoTexel.AI</span> */}
          <img
            src="/favicon.png"
            alt="InoTexel.AI Logo"
            className="logo-image"
          />
        </Link>

        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/services" onClick={closeMenu}>
              Services
            </Link>
          </li>
          <li>
            <Link to="/projects" onClick={closeMenu}>
              Projects
            </Link>
          </li>
          <li>
            <a href="/#contact" onClick={handleContactClick}>
              Contact
            </a>
          </li>
          <li>
            <Link to="/careers" onClick={closeMenu}>
              Careers
            </Link>
          </li>
          <li>
            <Link to="/home-alt" onClick={closeMenu}>
              About Us
            </Link>
          </li>
        </ul>

        <div className="right-nav">
          {/* Theme toggle — commented out (dark mode only)
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <span className="toggle-track">
              <span className="toggle-thumb">
                {isDark ? "🌙" : "☀️"}
              </span>
            </span>
          </button>
          */}

          <div
            className={`nav-burger ${menuOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          <a href="/#contact" className="nav-btn" onClick={handleContactClick}>
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
