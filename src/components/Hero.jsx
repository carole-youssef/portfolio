import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="section" style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          backgroundColor: 'var(--color-sage)',
          borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
          opacity: 0.2,
          zIndex: -1
        }}
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          backgroundColor: 'var(--color-muted-blue)',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          opacity: 0.2,
          zIndex: -1
        }}
      />

      <div className="container" style={{ textAlign: 'center', zIndex: 1 }}>
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: 'var(--space-md)', color: 'var(--color-olive)' }}
        >
          Bridging the gap between <br />
          <span style={{ color: 'var(--color-muted-blue)' }}>data</span> and <span style={{ color: 'var(--color-brown)' }}>design</span>.
        </motion.h1>
        
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto var(--space-lg) auto', color: 'var(--color-dark)' }}
        >
          I am a passionate developer and designer focused on building insightful data analytics tools and beautiful, user-centric experiences.
        </motion.p>
        
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}
        >
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#about" className="btn btn-outline">More About Me</a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
