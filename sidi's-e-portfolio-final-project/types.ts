
// FIX: Import React to resolve 'React' namespace error for React.ReactNode type.
import React from 'react';

export interface Skill {
  name: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
  icon: React.ReactNode;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  skillsUsed: string;
  experienceGained: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  interests?: string;
  certifications?: { name: string; url?: string }[];
  classProjects?: string[];
}
