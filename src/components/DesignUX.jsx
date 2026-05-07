import React from 'react';
import { motion } from 'framer-motion';

const designProjects = [
  {
    id: 1,
    title: 'E-Commerce App Redesign',
    problem: 'Users were abandoning their carts at a high rate due to a confusing checkout process and cluttered interface.',
    process: 'Conducted user interviews, created wireframes in Figma, and iterated on high-fidelity prototypes focusing on a minimal, distraction-free checkout flow.',
    solution: 'A streamlined 3-step checkout process that increased conversion rates by 15% in user testing. Delivered a modern, cohesive UI library.',
    imagePlaceholder: 'var(--color-muted-blue)'
  },
  {
    id: 2,
    title: 'Health Tracking Dashboard',
    problem: 'Patients found it difficult to understand their daily health metrics and often felt overwhelmed by raw data.',
    process: 'Researched data visualization best practices, developed user personas, and designed a dashboard with clear hierarchy and approachable color palettes.',
    solution: 'An intuitive dashboard that translates complex health data into simple, actionable insights, improving daily active usage.',
    imagePlaceholder: 'var(--color-sage)'
  }
];

const DesignUX = () => {
  return (
    <section className="section" style={{ backgroundColor: 'white' }}>
      <div className="container">
        <h2 className="title" style={{ color: 'var(--color-brown)', textAlign: 'right' }}>UX/UI & Design</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
          {designProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--space-lg)',
                alignItems: 'center'
              }}
            >
              {/* Image side - alternating based on index */}
              <div style={{ order: index % 2 === 0 ? 1 : 2, width: '100%', height: '400px', backgroundColor: project.imagePlaceholder, borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.25rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                [Insert Design Image Here]
              </div>

              {/* Content side */}
              <div style={{ order: index % 2 === 0 ? 2 : 1 }}>
                <h3 style={{ fontSize: '2rem', marginBottom: 'var(--space-md)', color: 'var(--color-dark)' }}>{project.title}</h3>
                
                <div style={{ marginBottom: 'var(--space-md)' }}>
                  <h4 style={{ color: 'var(--color-olive)', marginBottom: 'var(--space-xs)' }}>The Problem</h4>
                  <p>{project.problem}</p>
                </div>
                
                <div style={{ marginBottom: 'var(--space-md)' }}>
                  <h4 style={{ color: 'var(--color-muted-blue)', marginBottom: 'var(--space-xs)' }}>The Process</h4>
                  <p>{project.process}</p>
                </div>
                
                <div>
                  <h4 style={{ color: 'var(--color-brown)', marginBottom: 'var(--space-xs)' }}>The Solution</h4>
                  <p>{project.solution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignUX;
