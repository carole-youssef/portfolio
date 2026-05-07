import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--color-olive)', color: 'var(--color-cream)', padding: 'var(--space-xl) 0' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-md)' }}>
        <h2 style={{ color: 'var(--color-cream)', marginBottom: 'var(--space-sm)' }}>Let's Connect</h2>
        <p style={{ textAlign: 'center', maxWidth: '500px', marginBottom: 'var(--space-sm)' }}>
          Always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: '1.5rem' }}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--color-sage)'} onMouseOut={e => e.target.style.color = 'var(--color-cream)'}>
            <FiGithub />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--color-sage)'} onMouseOut={e => e.target.style.color = 'var(--color-cream)'}>
            <FiLinkedin />
          </a>
          <a href="mailto:hello@example.com" style={{ transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--color-sage)'} onMouseOut={e => e.target.style.color = 'var(--color-cream)'}>
            <FiMail />
          </a>
        </div>
        <div style={{ marginTop: 'var(--space-md)', fontSize: '0.875rem', opacity: 0.8 }}>
          &copy; {new Date().getFullYear()} Portfolio. Built with React & Vite.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
