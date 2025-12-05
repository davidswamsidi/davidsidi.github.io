
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';
import Tools from './components/Tools';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-300">
      <Header />
      <main className="container mx-auto px-4 md:px-8 lg:px-12">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Tools />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
};

export default App;
