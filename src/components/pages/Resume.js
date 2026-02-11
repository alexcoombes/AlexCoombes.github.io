/**
 * Resume Component - Professional experience and qualifications
 */
import React from 'react';
import { FaBriefcase, FaGraduationCap, FaCode, FaDownload } from 'react-icons/fa';
import './Resume.css';

function Resume() {
  const experience = [
    {
      id: 1,
      title: 'Founder and Operator',
      company: 'Coombes Training',
      period: 'Jul 2024 - Present',
      description: 'Founded and operate a science-based personal training business delivering personalised 1:1 coaching and structured programming for clients.',
      achievements: ['Manage end-to-end client relationships, onboarding, and progress tracking', 'Built and maintain the business website, handling content updates and SEO', 'Design and execute digital marketing campaigns to drive client acquisition', 'Handle all compliance documentation, scheduling, and business administration']
    },
    {
      id: 2,
      title: 'Member Services',
      company: 'Club Lime',
      period: 'Oct 2023 - Present',
      description: 'Provide front-line member support and contribute to operational improvements at a high-volume fitness facility.',
      achievements: ['Collaborated with management to develop and implement new member service protocols', 'Resolved member account inquiries efficiently, maintaining high satisfaction standards', 'Organised and facilitated fitness challenges to increase community engagement and retention']
    },
    {
      id: 3,
      title: 'Advanced Men\'s Gymnastics Coach',
      company: '360 Gymnastics',
      period: 'Oct 2021 - Apr 2024',
      description: 'Coached athletes at MAG levels 1–6, developing tailored training programs, assessment tools, and progression frameworks.',
      achievements: ['Designed structured assessment criteria to objectively track athlete development', 'Collaborated with coaching staff to integrate new training techniques across programs', 'Contributed to measurable improvements in team performance and competition readiness']
    }
  ];

  const education = [
    {
      degree: 'Graduate Diploma in Information Technology',
      school: 'Queensland University of Technology (QUT)',
      period: 'Completed Jan 2026',
      details: 'Computer Science Major • GPA: 6.375 • Coursework in software development, databases, data mining, cybersecurity, and systems analysis'
    },
    {
      degree: 'Bachelor of Science (Psychology Extended Major)',
      school: 'University of Queensland (UQ)',
      period: 'Completed Jun 2024',
      details: 'GPA: 5.786 • Research methods, statistical analysis, and evidence-based reasoning'
    }
  ];

  const skills = {
    'Languages': ['Python', 'C#', 'JavaScript', 'SQL', 'HTML/CSS', 'Dart'],
    'Frameworks': ['Flask', 'React', 'React Native', 'Node.js', 'Express', '.NET', 'Flutter', 'scikit-learn', 'pandas', 'SQLAlchemy'],
    'Data & ML': ['Tableau', 'Jupyter Notebook', 'NumPy', 'Matplotlib', 'GridSearchCV', 'Feature Engineering'],
    'Databases': ['MySQL', 'SQLite', 'SQL Server'],
    'Tools & Methods': ['Git', 'GitHub', 'Docker', 'REST APIs', 'Agile', 'UML', 'JSON', 'Excel']
  };

  return (
    <div className="resume-page">
      <div className="container">
        <div className="page-header">
          <h1>Resume</h1>
          <a href={`${process.env.PUBLIC_URL}/Alexander_Coombes_Resume.pdf`} download className="btn btn-primary">
            <FaDownload /> Download PDF
          </a>
        </div>

        <section className="resume-section">
          <h2><FaBriefcase /> Experience</h2>
          {experience.map(job => (
            <div key={job.id} className="experience-item">
              <h3>{job.title}</h3>
              <div className="job-meta">
                <span>{job.company}</span>
                <span>{job.period}</span>
              </div>
              <p>{job.description}</p>
              <ul>
                {job.achievements.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2><FaGraduationCap /> Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="education-item">
              <h3>{edu.degree}</h3>
              <div className="edu-meta">
                <span>{edu.school}</span>
                <span>{edu.period}</span>
              </div>
              <p>{edu.details}</p>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2><FaCode /> Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-category">
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Resume;
