/**
 * Footer Component
 * 
 * A simple footer with social links and copyright
 * Demonstrates importing and using React Icons
 */

import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaCode } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  // Get current year dynamically
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Social Links */}
          <div className="social-links">
            <a 
              href="https://github.com/alexcoombes" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/alexander-coombes-32a4b824b/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="mailto:alexcoombes07@gmail.com"
              className="social-link"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>

          {/* Copyright */}
          <div className="copyright">
            <p>
              <FaCode className="code-icon" /> with ❤️ by Alexander Coombes
            </p>
            <p>© {currentYear} All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
