/**
 * index.js - Application Entry Point
 * 
 * This is where React starts. It renders our App component
 * into the HTML element with id="root" in public/index.html
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css';
import App from './App';

// Find the root element in our HTML
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render our App component into the root element
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// React.StrictMode is a development tool that helps find potential problems
// It doesn't render anything visible but activates additional checks
