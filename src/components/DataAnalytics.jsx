import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: 'Bug Report System',
    description: 'A comprehensive system to track, manage, and resolve software bugs efficiently. Built with robust data management principles to ensure high reliability.',
    tools: ['Python', 'SQL', 'Pandas'],
    image: '/images/bug_report.png',
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'Car Ride DBMS',
    description: 'A Database Management System designed for car ride tracking and analytics. Handles complex relational data to provide insights into ride patterns.',
    tools: ['SQL', 'Python', 'Matplotlib'],
    image: '/images/car_ride.png',
    github: '#',
    demo: '#'
  },
  {
    id: 3,
    title: 'ChatGPT Survey Analysis',
    description: 'An in-depth data visualization project analyzing survey responses about ChatGPT usage. Employs advanced statistical methods to uncover trends.',
    tools: ['Python', 'Pandas', 'Numpy', 'Matplotlib'],
    image: '/images/survey_analysis.png',
    github: '#',
    demo: '#'
  }
];

const DataAnalytics = () => {
  return (
    <section id="projects" className="section" style={{ backgroundColor: 'var(--color-cream)' }}>
      <div className="container">
        <h2 className="title" style={{ color: 'var(--color-olive)' }}>Data Analytics & Dev</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-lg)' }}>
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              style={{
                backgroundColor: 'white',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ height: '250px', overflow: 'hidden', backgroundColor: 'var(--color-sage)' }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: 'var(--space-md)', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-xs)', color: 'var(--color-dark)' }}>{project.title}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: 'var(--space-sm)' }}>
                  {project.tools.map(tool => (
                    <span key={tool} style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', backgroundColor: 'var(--color-cream)', color: 'var(--color-olive)', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
                      {tool}
                    </span>
                  ))}
                </div>
                <p style={{ color: '#555', marginBottom: 'var(--space-md)', flexGrow: 1 }}>{project.description}</p>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <a href={project.github} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                    <FiGithub /> Code
                  </a>
                  <a href={project.demo} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DataAnalytics;
