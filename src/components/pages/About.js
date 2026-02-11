/**
 * About Component - Personal information and background
 */
import React from 'react';
import { FaUser, FaHeart, FaLightbulb, FaRocket } from 'react-icons/fa';
import './About.css';

function About() {
  const interests = [
    'Data Analysis & Visualisation', 'Machine Learning', 'Full-Stack Development', 
    'Mobile App Development', 'Database Design', 'Cybersecurity'
  ];

  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>About Me</h1>
          <p>Software developer with a passion for data-driven solutions</p>
        </div>

        <div className="about-content">
          <div className="about-grid">
            <div className="about-main">
              <section className="about-section">
                <h2><FaUser /> Who I Am</h2>
                <p>
                  I'm Alexander Coombes, a software developer and data analyst based in Brisbane, Australia. 
                  I recently completed my Graduate Diploma in Information Technology (Computer Science major, 
                  GPA: 6.375) at Queensland University of Technology, building on a Bachelor of Science 
                  in Psychology from the University of Queensland. This combination gives me a distinctive 
                  edge — I approach technical challenges with both rigorous analytical thinking and a deep 
                  understanding of how people interact with technology.
                </p>
                <p>
                  Throughout my studies, I've developed a strong portfolio of hands-on projects spanning 
                  full-stack web development, mobile applications, machine learning, and data analysis. 
                  From building a React Native fitness tracker with a Node.js backend to training 
                  classification models on COVID-19 data with scikit-learn, I thrive on turning complex 
                  problems into clean, functional solutions.
                </p>
              </section>

              <section className="about-section">
                <h2><FaLightbulb /> My Approach</h2>
                <p>
                  I believe the best software is built at the intersection of technical excellence and 
                  genuine empathy for the end user. My psychology background informs how I think about 
                  user experience, while my IT training ensures I can execute ideas with precision. 
                  Whether I'm designing a database schema, building a REST API, or creating an 
                  interactive data dashboard, I focus on writing clean, maintainable code and delivering 
                  solutions that genuinely serve the people using them.
                </p>
                <p>
                  Outside of development, I run my own personal training business, Coombes Training, 
                  which has sharpened my skills in client communication, project management, and 
                  delivering consistent results under real-world constraints.
                </p>
              </section>
            </div>

            <div className="about-sidebar">
              <div className="info-card">
                <h3><FaHeart /> Technical Interests</h3>
                <div className="interests-list">
                  {interests.map(interest => (
                    <span key={interest} className="interest-tag">{interest}</span>
                  ))}
                </div>
              </div>

              <div className="info-card">
                <h3><FaRocket /> Quick Facts</h3>
                <ul className="facts-list">
                  <li>🌏 Based in Brisbane, Australia</li>
                  <li>🎓 Graduate Diploma in IT (QUT) — GPA: 6.375</li>
                  <li>🧠 Bachelor of Science, Psychology (UQ)</li>
                  <li>💼 Founder, Coombes Training</li>
                  <li>📊 Python, C#, JavaScript, SQL, Dart</li>
                  <li>🔧 React, Flask, .NET, Flutter, Node.js</li>
                </ul>
              </div>

              <div className="info-card">
                <h3>Let's Connect</h3>
                <p>I'm actively seeking software development and data analyst roles in Brisbane. If you have an opportunity or just want to chat, I'd love to hear from you.</p>
                <a href="mailto:alexcoombes07@gmail.com" className="btn btn-primary btn-block">
                  Send Me an Email
                </a>
              </div>
            </div>
          </div>
        </div>

        <section className="values-section">
          <h2>What I Bring to a Team</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Technical Versatility</h3>
              <p>Comfortable across the full stack — from Python data pipelines and SQL databases to React frontends and mobile apps in Flutter.</p>
            </div>
            <div className="value-card">
              <h3>Analytical Thinking</h3>
              <p>A research-trained mindset for breaking down complex problems, evaluating evidence, and making data-informed decisions.</p>
            </div>
            <div className="value-card">
              <h3>Clear Communication</h3>
              <p>Experience explaining technical concepts to non-technical stakeholders, honed through coaching, client work, and business ownership.</p>
            </div>
            <div className="value-card">
              <h3>Continuous Learning</h3>
              <p>Genuinely passionate about staying current with emerging technologies, frameworks, and best practices in software development.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
