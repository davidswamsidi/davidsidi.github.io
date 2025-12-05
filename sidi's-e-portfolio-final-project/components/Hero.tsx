
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { LinkedinIcon, MailIcon, PhoneIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center -mt-16">
      <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white">
          Hi, I'm <span className="text-sky-400">{PERSONAL_INFO.name}</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          {PERSONAL_INFO.title}
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-sky-400 transition-colors duration-300">
            <LinkedinIcon className="w-8 h-8" />
          </a>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-gray-400 hover:text-sky-400 transition-colors duration-300">
            <MailIcon className="w-8 h-8" />
          </a>
           <a href={`tel:${PERSONAL_INFO.phone}`} className="text-gray-400 hover:text-sky-400 transition-colors duration-300">
            <PhoneIcon className="w-8 h-8" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
