/**
 * Home Page Component
 * 
 * Landing page with hero section and introduction
 * 
 * React Concepts:
 * - useEffect Hook: For side effects like animations on mount
 * - useState: For managing component state
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCode, FaDatabase, FaChartBar } from 'react-icons/fa';
import './Home.css';

function Home() {
  // State for animation on page load
  const [isVisible, setIsVisible] = useState(false);

  // useEffect runs after component mounts
  useEffect(() => {
    // Trigger animation after a short delay
    setTimeout(() => {
      setIsVisible(true);
    }, 100);
  }, []); // Empty array means this runs once on mount

  return (
    <div className={`home-page ${isVisible ? 'fade-in' : ''}`}>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Alexander Coombes</span>
            </h1>
            <p className="hero-subtitle">
              Software Developer &amp; Data Analyst
            </p>
            <p className="hero-description">
              Recent IT graduate from QUT with a Computer Science major and a Psychology background, 
              specialising in full-stack development, data analysis, and machine learning. 
              I bring analytical rigour and a user-centred perspective to every project I build.
            </p>
            <div className="hero-buttons">
              <Link to="/portfolio" className="btn btn-primary">
                View My Work <FaArrowRight className="btn-icon" />
              </Link>
              <Link to="/resume" className="btn btn-secondary">
                Download Résumé
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src={`${process.env.PUBLIC_URL}/images/seoul-palace-water.jpg`}
              alt="Gyeongbokgung Palace, Seoul" 
              className="hero-photo"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">What I Do</h2>
          <div className="features-grid">
            <div className="feature-card">
              <FaCode className="feature-icon" />
              <h3>Full-Stack Development</h3>
              <p>Building responsive web and mobile applications with React, Node.js, Flask, C#/.NET, and Flutter — from database design through to polished user interfaces.</p>
            </div>
            <div className="feature-card">
              <FaDatabase className="feature-icon" />
              <h3>Data Analysis &amp; ML</h3>
              <p>Transforming raw data into actionable insights using Python, pandas, scikit-learn, and Tableau. Experienced in predictive modelling, feature engineering, and statistical analysis.</p>
            </div>
            <div className="feature-card">
              <FaChartBar className="feature-icon" />
              <h3>Problem Solving</h3>
              <p>Combining a Psychology degree with technical training to approach challenges with both analytical precision and an understanding of how people interact with technology.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <h2>Let's build something together</h2>
          <p>I'm actively seeking software development and data analyst opportunities in Brisbane. Let's connect.</p>
          <Link to="/about" className="btn btn-primary">
            Get In Touch <FaArrowRight className="btn-icon" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
