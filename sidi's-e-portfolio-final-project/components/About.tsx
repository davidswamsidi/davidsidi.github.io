
import React from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="text-center max-w-3xl mx-auto">
        <p className="text-gray-300 text-lg leading-relaxed">
            {PERSONAL_INFO.objective}
        </p>
      </div>
    </Section>
  );
};

export default About;
