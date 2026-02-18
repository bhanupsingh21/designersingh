import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Work from './sections/Work';
import Skills from './sections/Skills';
import KnowMe from './sections/KnowMe';
import Contact from './sections/Contact';
import SmoothScroll from './components/SmoothScroll';

function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Work />
        <KnowMe />
      </main>
      <Contact />
    </SmoothScroll>
  );
}

export default App;
