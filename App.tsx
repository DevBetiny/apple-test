import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Navigation />
      
      {/* 
        Scroll Snap Container 
        h-screen: Occupies full viewport height
        overflow-y-scroll: Enables vertical scrolling
        snap-y: Enables vertical snapping
        snap-mandatory: Forces the scroll to finish on a snap point
      */}
      <main 
        id="main-container" 
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        <HeroSection />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default App;