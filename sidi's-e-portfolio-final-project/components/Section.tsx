
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-16 md:py-24 animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 md:mb-12 text-center">
          {title}
          <span className="block h-1 w-20 bg-sky-500 mx-auto mt-3"></span>
        </h2>
        {children}
      </div>
    </section>
  );
};

export default Section;
