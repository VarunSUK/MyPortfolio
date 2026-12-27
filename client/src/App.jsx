import React from 'react';
import { MotionConfig } from 'framer-motion';
import NeuralNetworkBackground from './components/NeuralNetworkBackground';
import SocialBar from './components/SocialBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <NeuralNetworkBackground />
      <SocialBar />
      <Navbar />
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 md:px-20 xl:px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
