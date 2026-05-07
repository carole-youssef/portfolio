import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        padding: 'var(--space-md) 0',
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(245, 242, 235, 0.9)',
        backdropFilter: 'blur(10px)',
        zIndex: 100
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-olive)' }}>
          Portfolio.
        </Link>
        <nav style={{ display: 'flex', gap: 'var(--space-md)' }}>
          <a href="#about" style={{ fontWeight: 500, transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--color-sage)'} onMouseOut={e => e.target.style.color = 'inherit'}>About</a>
          <a href="#projects" style={{ fontWeight: 500, transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--color-sage)'} onMouseOut={e => e.target.style.color = 'inherit'}>Work</a>
          <a href="#contact" style={{ fontWeight: 500, transition: 'color 0.3s' }} onMouseOver={e => e.target.style.color = 'var(--color-sage)'} onMouseOut={e => e.target.style.color = 'inherit'}>Contact</a>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
