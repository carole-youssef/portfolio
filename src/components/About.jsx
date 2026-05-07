import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'white' }}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-xl)',
            alignItems: 'center'
          }}
        >
          <div>
            <h2 className="title" style={{ textAlign: 'left', color: 'var(--color-brown)' }}>About Me</h2>
            <p style={{ marginBottom: 'var(--space-sm)', fontSize: '1.125rem' }}>
              I thrive at the intersection of logic and creativity. With a strong foundation in Computer Science, I specialize in Data Analytics, uncovering stories hidden within numbers.
            </p>
            <p style={{ marginBottom: 'var(--space-sm)', fontSize: '1.125rem' }}>
              Simultaneously, my passion for UX/UI and graphic design ensures that these insights are presented through intuitive, aesthetically pleasing interfaces. I believe that powerful tools should also be delightful to use.
            </p>
            <p style={{ fontSize: '1.125rem' }}>
              When I'm not writing Python scripts or SQL queries, you can find me tweaking curves in Figma or exploring new color palettes.
            </p>
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
            {['Python', 'SQL', 'Pandas', 'Matplotlib', 'Numpy', 'React', 'Figma', 'UI/UX Design', 'Data Visualization'].map((skill, index) => (
              <motion.span 
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                style={{
                  backgroundColor: 'var(--color-cream)',
                  color: 'var(--color-olive)',
                  padding: '0.75rem 1.5rem',
                  borderRadius: 'var(--radius-full)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
