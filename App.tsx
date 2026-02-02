import React from 'react';
import CustomCursor from './components/CustomCursor';

import Hero from './components/Hero';
import Marquee from './components/Marquee';
import BentoGrid from './components/BentoGrid';
import Curriculum from './components/Curriculum';
import Showcase from './components/Showcase';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-toxic selection:text-black">
      <CustomCursor />
      <main>
        <Hero />
        <Marquee />
        <BentoGrid />
        <Showcase />
        <Curriculum />
        <Pricing />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;