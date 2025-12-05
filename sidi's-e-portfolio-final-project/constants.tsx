
import React from 'react';
import type { SkillCategory, ExperienceItem, ProjectItem, EducationItem } from './types';
import { DatabaseIcon, BarChartIcon, CpuIcon, CodeIcon, BriefcaseIcon } from './components/Icons';

export const PERSONAL_INFO = {
  name: "David Sidi",
  title: "Business Information Technology Student",
  objective: "I’m a Business Information Technology student with a minor in Social Science, combining technical skills with a strong understanding of people and systems. I work with Python, SQL, Power BI, and Excel to turn data into clear insights and build efficient, user-focused solutions. My experience includes database management, dashboard development, workflow optimization, and basic web development. I’m driven by accuracy, problem-solving, and creating scalable improvements that enhance both operations and user experience.",
  email: "Davidswamsidi@gmail.com",
  phone: "+1 (254)-400-8148",
  linkedin: "https://www.linkedin.com/in/david-sidi-8a1890252",
};

export const SKILL_DATA: SkillCategory[] = [
  {
    category: 'Data Analysis & Visualization',
    icon: <BarChartIcon className="w-6 h-6 mr-3 text-sky-400" />,
    skills: [
      { name: 'SQL' },
      { name: 'Python' },
      { name: 'R' },
      { name: 'Excel' },
      { name: 'Power BI' },
    ],
  },
  {
    category: 'Database Management',
    icon: <DatabaseIcon className="w-6 h-6 mr-3 text-sky-400" />,
    skills: [
      { name: 'MySQL' },
    ],
  },
  {
    category: 'Technical & Other Skills',
    icon: <CpuIcon className="w-6 h-6 mr-3 text-sky-400" />,
    skills: [
      { name: 'Video-Mix' },
      { name: 'ProPresenter' },
    ],
  },
   {
    category: 'Core Competencies',
    icon: <BriefcaseIcon className="w-6 h-6 mr-3 text-sky-400" />,
    skills: [
      { name: 'Problem-Solving' },
      { name: 'Critical Thinking' },
      { name: 'Communication' },
      { name: 'Team Collaboration' },
      { name: 'Adaptability' },
    ],
  },
   {
    category: 'Relevant Courses',
    icon: <CodeIcon className="w-6 h-6 mr-3 text-sky-400" />,
    skills: [
      { name: 'Database Management' },
      { name: 'Business Analytics' },
      { name: 'Programming Logic' },
      { name: 'App & Web Development' },
      { name: 'Principles of Marketing' },
      { name: 'Organizational Behavior' },
      { name: 'Statistics' },
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: 'Tennessee Army National Guard',
    role: 'Combat Engineer',
    period: 'Aug 2023 - Present',
    description: [
      'Led and trained small units in high-pressure environments, ensuring mission success through strong communication and decision-making.',
      'Executed demolition, obstacle clearance, and construction of bunkers, bridges, and barriers to support tactical operations.',
      'Operated and maintained heavy machinery while applying advanced land navigation and route planning skills.',
      'Demonstrated resilience and adaptability by excelling under demanding physical and mental conditions.',
    ],
  },
  {
    company: "Dick's Sporting Goods",
    role: 'Team Member',
    period: 'Jul 2023 - Sep 2025',
    location: 'Bristol, TN',
    description: [
      'Processed transactions accurately while delivering excellent customer service.',
      'Advised customers on products, promoted sales, and boosted revenue.',
      'Collaborated with team members to maintain organized, efficient store operations.',
      'Assisted customers with product selection and providing recommendations.',
    ],
  },
  {
    company: 'First Presbyterian Church',
    role: 'Intern',
    period: 'Jun 2021 - Aug 2024',
    location: 'Bristol, TN',
    description: [
      'Managed live broadcasts using Video-Mix and ProPresenter.',
      'Operated cameras and produced high-quality streams on Facebook and YouTube.',
      'Solved technical challenges quickly to ensure smooth audience engagement.',
    ],
  },
    {
    company: "Bush's Chicken Restaurant",
    role: 'Intern',
    period: 'Feb 2020 - May 2021',
    description: [
      'Provided quick, accurate service while maintaining cleanliness and safety.',
      'Supported team operations in a fast-paced environment.',
      'Recognized for reliability, adaptability, and a strong work ethic.',
    ],
  },
];

export const PROJECT_DATA: ProjectItem[] = [
  {
    title: 'AI Newsletter Automation Tool',
    description: 'Engineered an automated content generation tool that simulates fetching news via API and utilizes AI logic to draft professional newsletters based on user-defined topics and tones. Integrated directly into the E-Portfolio to demonstrate full-stack logic capabilities.',
    skillsUsed: 'React, TypeScript, Asynchronous Programming, UI/UX Design, GitHub Integration',
    experienceGained: 'Developed proficiency in simulating backend processes on the frontend, managing loading states for better user experience, and creating clean, functional interfaces for business tools.',
  },
  {
    title: 'Professional E-Portfolio Website',
    description: 'Designed and developed a responsive, modern personal website to showcase academic and professional achievements. Features interactive live tools, a dynamic project showcase, and a component-based architecture.',
    skillsUsed: 'React, TypeScript, Tailwind CSS, UI/UX Design',
    experienceGained: 'Gained practical experience in building and deploying scalable web applications, implementing complex UI logic, and presenting technical work professionally.',
  },
  {
    title: 'Interactive Course Knowledge Quiz Bowl',
    description: 'Created a dynamic trivia application designed to reinforce core concepts from Business Information Technology courses, featuring immediate feedback loops, score tracking, and conditional logic.',
    skillsUsed: 'React, State Management (Hooks), Tailwind CSS, Educational Technology',
    experienceGained: 'Mastered React hooks for complex state management, improved ability to structure data-driven components, and learned to deploy interactive educational tools that engage users.',
  },
  {
    title: 'Data Management & Process Optimization Project',
    description: 'Designed and implemented a database solution to centralize inventory and customer data for a simulated mid-sized company, improving data accuracy and accessibility.',
    skillsUsed: 'SQL, Python, Excel, and data visualization tools for database creation, query development, and reporting.',
    experienceGained: 'Strengthened analytical and problem-solving skills, applied project management principles, and developed teamwork and communication abilities by collaborating with peers to deliver a real-world business solution.',
  }
];

export const EDUCATION_DATA: EducationItem[] = [
    {
        institution: 'Tennessee Technological University (TTU)',
        degree: 'Bachelor of Science in Business & Information Technology',
        period: 'Graduation: Summer 2026',
        location: 'Cookeville, TN',
        interests: 'I am primarily interested in data analytics applied to sports team management and operational efficiency in high-pressure environments.',
        certifications: [
            { name: 'GitKraken Git Certification', url: 'https://learn.gitkraken.com/certificates/hu2itpjzyn' },
            { name: 'Business Ethics', url: 'https://www.linkedin.com/learning/certificates/7ccabd7319c02da8c3663f1885ba899c19f264bc3b9c1b4e324dc57eb5fcb8db?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BV7bTj1z7SWClVhRCYA5iUw%3D%3D' },
            { name: 'Delivering an Authentic Elevator Pitch', url: 'https://www.linkedin.com/learning/certificates/d466598e17644fc1594e272339c937c465d9e1ba7b49ed230f0f675357dc9a8f?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3Bv5OiXRCHRB%2Bvoyrt5H2byg%3D%3D' }
        ],
        classProjects: [
            'Sports Performance Analysis Dashboard (Power BI)',
            'Inventory Management Database System (SQL)',
            'Professional E-Portfolio Website (React/TypeScript)',
            'Interactive Course Knowledge Quiz Bowl (React/TypeScript)',
            'AI Newsletter Automation Tool (Python/React)'
        ]
    }
];
