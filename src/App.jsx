import React from 'react';
import './App.css';
import HUD from './components/HUD';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Hero from './components/Hero';

function App() {
  return (
    <div className="App">
      <HUD />
      <Hero />
      <About />
      <Portfolio />
      <Experience />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
