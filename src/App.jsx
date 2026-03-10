import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Highlights from './components/Highlights';
import Gallery from './components/Gallery';
import Sponsors from './components/Sponsors';
import TelemetryDashboard from './components/TelemetryDashboard';
import Exhibit from './components/Exhibit';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollRibbon from './components/ScrollRibbon';

function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />

      <div className="volumetric-light"></div>
      <div className="texture-overlay"></div>
      <div className="racing-grid"></div>

      {/* The master SVG light trail */}
      <ScrollRibbon />

      <main>
        <Hero />
        <Experience />
        <Highlights />
        <Gallery />
        <Sponsors />
        <TelemetryDashboard />
        <Exhibit />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
