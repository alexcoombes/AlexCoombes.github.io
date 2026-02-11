/**
 * Portfolio Component - Displays GitHub projects, dashboards, and local photos
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt, FaCamera, FaCode, FaChartBar } from 'react-icons/fa';
import { fetchGitHubRepos, getLocalPhotos } from '../../services/api';
import './Portfolio.css';

function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [photos] = useState(getLocalPhotos());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const repos = await fetchGitHubRepos();
        setProjects(repos);
      } catch (err) {
        console.error('Error loading portfolio:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <div className="loading-container"><div className="loading-spinner"></div></div>;

  return (
    <div className="portfolio-page">
      <div className="container">
        <div className="page-header">
          <h1>My Portfolio</h1>
          <p>A selection of projects showcasing my work in software development, data analysis, and machine learning</p>
        </div>

        {/* GitHub Projects */}
        <section className="projects-section" id="projects">
          <h2><FaCode /> Software Projects</h2>
          <p className="section-description">Applications and tools built across a range of languages and frameworks — from full-stack web apps to mobile applications and ML pipelines.</p>
          
          {projects.length > 0 ? (
            <>
              <div className="projects-grid">
                {projects.map(project => (
                  <div key={project.id} className="project-card">
                    <div className="project-header">
                      <h3><Link to={`/project/${project.id}`}>{project.name}</Link></h3>
                      <a href={project.html_url} target="_blank" rel="noopener noreferrer">
                        <FaGithub />
                      </a>
                    </div>
                    <p className="project-description">{project.description || 'No description'}</p>
                    <div className="project-stats">
                      {project.language && <span className="project-language">{project.language}</span>}
                      <span><FaStar /> {project.stargazers_count}</span>
                      <span><FaCodeBranch /> {project.forks_count}</span>
                    </div>
                    <Link to={`/project/${project.id}`} className="btn btn-small btn-primary">
                      View Details <FaExternalLinkAlt />
                    </Link>
                  </div>
                ))}
              </div>
              <div className="github-profile-link">
                <a href="https://github.com/alexcoombes" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  View All on GitHub <FaGithub />
                </a>
              </div>
            </>
          ) : (
            <div className="no-projects-message">
              <p>No projects available yet. Check back soon!</p>
              <a href="https://github.com/alexcoombes" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Visit My GitHub Profile <FaGithub />
              </a>
            </div>
          )}
        </section>

        {/* Data Dashboards Section */}
        <section className="dashboards-section" id="dashboards">
          <h2><FaChartBar /> Data Dashboards</h2>
          <p className="section-description">Interactive data visualisations and analytical dashboards built to explore real-world datasets.</p>
          
          <div className="dashboard-card">
            <div className="dashboard-content">
              <div className="dashboard-info">
                <h3>COVID-19 Global Dashboard</h3>
                <p className="dashboard-description">
                  An interactive Tableau dashboard analysing global COVID-19 data, featuring infection rates, 
                  death percentages by continent, and population infection forecasting. Built as part of a 
                  comprehensive data analysis project that involved SQL-based data exploration, cleaning, 
                  and transformation before visualisation.
                </p>
                <div className="dashboard-tech-tags">
                  <span className="tech-tag">Tableau</span>
                  <span className="tech-tag">SQL</span>
                  <span className="tech-tag">Data Analysis</span>
                  <span className="tech-tag">Data Visualisation</span>
                </div>
                <a 
                  href="https://public.tableau.com/app/profile/alexander.coombes/viz/PortfolioProjectCovidDashboard_17700050455700/Dashboard1" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary"
                >
                  View Live Dashboard <FaExternalLinkAlt />
                </a>
              </div>
              <div className="dashboard-preview">
                <a 
                  href="https://public.tableau.com/app/profile/alexander.coombes/viz/PortfolioProjectCovidDashboard_17700050455700/Dashboard1" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="dashboard-preview-link"
                >
                  <div className="dashboard-preview-placeholder">
                    <FaChartBar className="dashboard-preview-icon" />
                    <span>View on Tableau Public</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Photography Section */}
        {photos.length > 0 && (
          <section className="photos-section" id="photography">
            <h2><FaCamera /> Photography</h2>
            <p className="section-description">Travel photography from Seoul, South Korea</p>
            <div className="photos-grid">
              {photos.slice(0, 6).map(photo => (
                <div key={photo.id} className="photo-card">
                  <img src={photo.url} alt={photo.title} className="photo-image" />
                  <div className="photo-title">{photo.title}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default Portfolio;
