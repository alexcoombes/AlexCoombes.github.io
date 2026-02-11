/**
 * Header Component
 * 
 * React Concepts Demonstrated:
 * - Functional Components: Modern way to write React components
 * - useState Hook: For managing component state (mobile menu toggle)
 * - NavLink: Special Link that knows if it's active
 * - Event Handling: onClick for menu toggle
 */

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import SearchBar from './SearchBar';
import './Header.css';

function Header() {
  // useState hook - manages whether mobile menu is open
  // Returns [currentValue, setterFunction]
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when a link is clicked (for mobile)
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          {/* Logo/Brand */}
          <NavLink to="/" className="logo" onClick={closeMenu}>
            <span className="logo-text">AC</span>
            <span className="logo-subtitle">Developer</span>
          </NavLink>

          {/* Search Bar - Desktop only */}
          <div className="desktop-search">
            <SearchBar />
          </div>

          {/* Desktop Navigation */}
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/about" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/resume" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Resume
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/portfolio" 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Portfolio
              </NavLink>
            </li>
          </ul>

          {/* Mobile Menu Toggle Button */}
          <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
