/**
 * SearchBar Component - Global search with dropdown navigation
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaTimes } from 'react-icons/fa';
import './SearchBar.css';

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Search logic
  useEffect(() => {
    const searchableItems = [
      { title: 'Home', path: '/', type: 'page', keywords: ['home', 'main'] },
      { title: 'About', path: '/about', type: 'page', keywords: ['about', 'bio'] },
      { title: 'Resume', path: '/resume', type: 'page', keywords: ['resume', 'cv'] },
      { title: 'Portfolio', path: '/portfolio', type: 'page', keywords: ['portfolio', 'projects'] },
      { title: 'Work Experience', path: '/resume#experience', type: 'section', keywords: ['work', 'job'] },
      { title: 'Education', path: '/resume#education', type: 'section', keywords: ['education', 'degree'] },
      { title: 'Skills', path: '/resume#skills', type: 'section', keywords: ['skills', 'technical'] },
      { title: 'My Projects', path: '/portfolio#projects', type: 'section', keywords: ['github', 'code'] },
      { title: 'Photography', path: '/portfolio#photography', type: 'section', keywords: ['photos', 'flickr'] }
    ];

    if (!searchTerm.trim()) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const filtered = searchableItems.filter(item => {
      const term = searchTerm.toLowerCase();
      return item.title.toLowerCase().includes(term) ||
        item.keywords.some(k => k.includes(term));
    }).slice(0, 8);

    setSuggestions(filtered);
    setShowDropdown(filtered.length > 0);
  }, [searchTerm]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionClick = useCallback((path) => {
    setSearchTerm('');
    setShowDropdown(false);
    
    if (path.includes('#')) {
      const [pagePath, hash] = path.split('#');
      navigate(pagePath);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigate(path);
    }
  }, [navigate]);

  return (
    <div className="search-bar-container" ref={searchRef}>
      <form className="search-bar-form" onSubmit={(e) => {
        e.preventDefault();
        if (suggestions[0]) handleSuggestionClick(suggestions[0].path);
      }}>
        <FaSearch className="search-bar-icon" />
        <input
          type="text"
          placeholder="Search pages..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar-input"
        />
        {searchTerm && (
          <button type="button" onClick={() => setSearchTerm('')} className="search-clear-btn">
            <FaTimes />
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="search-dropdown">
          {suggestions.map((item, i) => (
            <button key={i} className="search-suggestion" onClick={() => handleSuggestionClick(item.path)}>
              <span className="suggestion-icon">
                {item.type === 'page' ? '📄' : item.type === 'section' ? '📌' : '⚡'}
              </span>
              <div className="suggestion-content">
                <span className="suggestion-title">{item.title}</span>
                <span className="suggestion-type">{item.type}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
