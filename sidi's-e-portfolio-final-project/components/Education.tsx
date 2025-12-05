import React from 'react';
import Section from './Section';
import { EDUCATION_DATA } from '../constants';
import { GithubIcon, LinkedinIcon } from './Icons';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education">
      <div className="bg-gray-800 rounded-lg p-8 max-w-3xl mx-auto shadow-lg border border-gray-700">
        {EDUCATION_DATA.map((edu, index) => (
          <div key={index} className="space-y-6">
            <div className="text-center border-b border-gray-700 pb-6">
                <h3 className="text-2xl font-bold text-white">{edu.institution}</h3>
                <p className="text-xl text-sky-400 mt-2">{edu.degree}</p>
                <p className="text-gray-400 mt-2 font-medium">{edu.period} <span className="mx-2">•</span> {edu.location}</p>
            </div>

            {edu.interests && (
                <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Interests</h4>
                    <p className="text-gray-300 leading-relaxed">{edu.interests}</p>
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                {edu.certifications && edu.certifications.length > 0 && (
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-3">Certifications</h4>
                        <ul className="space-y-3">
                            {edu.certifications.map((cert, idx) => {
                                const isGit = cert.name.toLowerCase().includes('github') || cert.name.toLowerCase().includes('git');
                                const isLinkedin = cert.url?.toLowerCase().includes('linkedin') || cert.name.toLowerCase().includes('linkedin');
                                
                                const Content = () => (
                                    <>
                                        {isGit && <GithubIcon className="w-5 h-5 mr-3 text-white" />}
                                        {isLinkedin && <LinkedinIcon className="w-5 h-5 mr-3 text-white" />}
                                        <span className={cert.url && cert.url !== '#' ? "underline decoration-sky-500/50 hover:decoration-sky-400" : ""}>{cert.name}</span>
                                    </>
                                );

                                return (
                                    <li key={idx}>
                                        {cert.url && cert.url !== '#' ? (
                                            <a 
                                                href={cert.url} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="flex items-center text-gray-300 bg-gray-700/50 p-3 rounded hover:bg-gray-700 transition-colors hover:text-white group"
                                            >
                                                <Content />
                                            </a>
                                        ) : (
                                            <div className="flex items-center text-gray-300 bg-gray-700/50 p-3 rounded hover:bg-gray-700 transition-colors">
                                                <Content />
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )}

                {edu.classProjects && edu.classProjects.length > 0 && (
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-3">Key Projects & Deliverables</h4>
                        <ul className="space-y-2">
                            {edu.classProjects.map((proj, idx) => (
                                <li key={idx} className="flex items-start">
                                    <span className="text-sky-500 mr-2 mt-1">▹</span>
                                    <span className="text-gray-300">{proj}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Education;