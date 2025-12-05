
import React, { useState } from 'react';
import Section from './Section';
import { PROJECT_DATA } from '../constants';
import type { ProjectItem } from '../types';
import { ChevronDownIcon } from './Icons';

const ProjectAccordionItem: React.FC<{
  project: ProjectItem;
  isOpen: boolean;
  onClick: () => void;
}> = ({ project, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-700 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-5 px-6 focus:outline-none hover:bg-gray-700/50 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <ChevronDownIcon
          className={`w-6 h-6 text-sky-400 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-6 pt-0">
            <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="space-y-4">
                <div>
                    <h4 className="font-semibold text-sky-400 mb-2">Skills Used:</h4>
                    <p className="text-gray-300">{project.skillsUsed}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-sky-400 mb-2">Experience Gained:</h4>
                    <p className="text-gray-300">{project.experienceGained}</p>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [openProjectIndex, setOpenProjectIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenProjectIndex(openProjectIndex === index ? null : index);
  };

  return (
    <Section id="projects" title="Projects">
        <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700">
            {PROJECT_DATA.map((project, index) => (
                <ProjectAccordionItem
                    key={index}
                    project={project}
                    isOpen={openProjectIndex === index}
                    onClick={() => handleToggle(index)}
                />
            ))}
        </div>
    </Section>
  );
};

export default Projects;
