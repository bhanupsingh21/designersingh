import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Work from './sections/Work';
import Skills from './sections/Skills';
import KnowMe from './sections/KnowMe';
// import SeeMoreWork from './sections/SeeMoreWork';
import Contact from './sections/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Work />
        <KnowMe />
        {/* <SeeMoreWork /> */}
      </main>
      <Contact />
    </>
  );
}

export default App;
