import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import DataAnalytics from './components/DataAnalytics';
import DesignUX from './components/DesignUX';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Hero />
          <About />
          <DataAnalytics />
          <DesignUX />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
