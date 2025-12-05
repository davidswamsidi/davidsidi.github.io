
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { LinkedinIcon, MailIcon, PhoneIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-400 py-8">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold text-white mb-4">Get In Touch</h3>
        <div className="flex justify-center space-x-6 mb-6">
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-sky-400 transition-colors duration-300">
                <LinkedinIcon className="w-7 h-7" />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-gray-400 hover:text-sky-400 transition-colors duration-300">
                <MailIcon className="w-7 h-7" />
            </a>
            <a href={`tel:${PERSONAL_INFO.phone}`} className="text-gray-400 hover:text-sky-400 transition-colors duration-300">
                <PhoneIcon className="w-7 h-7" />
            </a>
        </div>
        <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
