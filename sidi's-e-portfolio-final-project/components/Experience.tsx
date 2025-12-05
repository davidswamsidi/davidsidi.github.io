
import React from 'react';
import Section from './Section';
import { EXPERIENCE_DATA } from '../constants';
import type { ExperienceItem } from '../types';

const TimelineItem: React.FC<{ item: ExperienceItem, isLast: boolean }> = ({ item, isLast }) => {
    return (
        <div className="relative pl-8 sm:pl-32 py-6 group">
            <div className="absolute top-5 left-0 w-2 h-2 mt-1 bg-sky-500 rounded-full z-20"></div>
            <div className={`absolute top-7 left-1 h-full ${isLast ? '' : 'border-l-2'} border-gray-700/50 z-10`}></div>
            <div className="mb-4">
                <h3 className="text-lg font-bold text-white">{item.role}</h3>
                <p className="text-md text-sky-400">{item.company}{item.location && `, ${item.location}`}</p>
                <p className="text-sm text-gray-500">{item.period}</p>
            </div>
            <ul className="list-disc list-inside text-gray-400 space-y-2">
                {item.description.map((point, index) => (
                    <li key={index}>{point}</li>
                ))}
            </ul>
        </div>
    );
};

const Experience: React.FC = () => {
    return (
        <Section id="experience" title="Work Experience">
            <div className="relative">
                {EXPERIENCE_DATA.map((item, index) => (
                    <TimelineItem key={index} item={item} isLast={index === EXPERIENCE_DATA.length - 1} />
                ))}
            </div>
        </Section>
    );
};

export default Experience;
