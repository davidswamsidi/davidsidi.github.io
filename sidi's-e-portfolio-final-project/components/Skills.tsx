
import React from 'react';
import Section from './Section';
import { SKILL_DATA } from '../constants';
import type { SkillCategory } from '../types';

const SkillCard: React.FC<{ categoryData: SkillCategory }> = ({ categoryData }) => {
    return (
        <div className="bg-gray-800 rounded-lg p-6 transform hover:scale-105 transition-transform duration-300 shadow-lg">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                {categoryData.icon}
                {categoryData.category}
            </h3>
            <div className="flex flex-wrap gap-2">
                {categoryData.skills.map((skill) => (
                    <span key={skill.name} className="bg-gray-700 text-sky-300 text-sm font-medium px-3 py-1 rounded-full">
                        {skill.name}
                    </span>
                ))}
            </div>
        </div>
    );
};


const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Skills & Expertise">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILL_DATA.map((category, index) => (
          <SkillCard key={index} categoryData={category} />
        ))}
      </div>
    </Section>
  );
};

export default Skills;
