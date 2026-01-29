import React from 'react';
import { CustomCursor } from './components/UI';
import { Header, Hero, Problems, Platform } from './components/LayoutComponents';
import { Roadmap, Mentor, Cases, Pricing, Warning, FAQ, Footer } from './components/ContentSections';

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-text-primary selection:bg-accent selection:text-white overflow-x-hidden">
      {/* Visual background noise/texture can be added here */}
      <CustomCursor />
      
      <Header />
      
      <main>
        <Hero />
        <Problems />
        <Platform />
        <Roadmap />
        <Mentor />
        <Cases />
        <Pricing />
        <Warning />
        <FAQ />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;