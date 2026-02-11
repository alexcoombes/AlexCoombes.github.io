/**
 * ProjectDetail Component - Shows individual project information
 */
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaStar } from 'react-icons/fa';
import { fetchGitHubRepo } from '../../services/api';
import './ProjectDetail.css';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProject = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchGitHubRepo(id);
      setProject(data);
      setError(null);
    } catch (err) {
      setError('Failed to load project details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { loadProject(); }, [loadProject]);

  if (loading) return <div className="loading-container"><div className="loading-spinner"></div></div>;
  if (error || !project) return (
    <div className="error-container">
      <p>{error || 'Project not found'}</p>
      <Link to="/portfolio" className="btn btn-primary">Back to Portfolio</Link>
    </div>
  );

  return (
    <div className="project-detail-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          <FaArrowLeft /> Back
        </button>

        <div className="project-header-detail">
          <h1>{project.name}</h1>
          <div className="project-meta">
            <span><FaStar /> {project.stargazers_count} stars</span>
            {project.language && <span>{project.language}</span>}
          </div>
        </div>

        <div className="project-links">
          <a href={project.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <FaGithub /> View on GitHub
          </a>
          {project.homepage && (
            <a href={project.homepage} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
        </div>

        <section className="detail-section">
          <h2>Description</h2>
          <p>{project.description || 'No description available.'}</p>
          
          {project.topics?.length > 0 && (
            <>
              <h3>Topics</h3>
              <div className="topics-list">
                {project.topics.map(topic => (
                  <span key={topic} className="topic-tag">{topic}</span>
                ))}
              </div>
            </>
          )}

          {project.languages && Object.keys(project.languages).length > 0 && (
            <>
              <h3>Languages</h3>
              <div className="language-stats">
                {Object.entries(project.languages).map(([lang, bytes]) => {
                  const total = Object.values(project.languages).reduce((sum, val) => sum + val, 0);
                  const percent = ((bytes / total) * 100).toFixed(1);
                  return (
                    <div key={lang} className="language-item">
                      <span>{lang}</span>
                      <span>{percent}%</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default ProjectDetail;
