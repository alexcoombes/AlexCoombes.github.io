/**
 * App.js - Main Application Component
 * 
 * Root component of the React application.
 * Sets up routing structure and contains the main layout.
 */

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/App.css';

// Import common components that appear on every page
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Import page components
import Home from './components/pages/Home';
import About from './components/pages/About';
import Resume from './components/pages/Resume';
import Portfolio from './components/pages/Portfolio';
import ProjectDetail from './components/pages/ProjectDetail';

function App() {
  return (
    // Router component enables navigation in our single-page application
    <Router>
      <div className="App">
        {/* Header appears on all pages */}
        <Header />
        
        {/* Main content area where pages will be rendered */}
        <main className="main-content">
          {/* Routes define which component to show for each URL */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/portfolio" element={<Portfolio />} />
            {/* Dynamic route - :id will be replaced with actual project ID */}
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </main>
        
        {/* Footer appears on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
