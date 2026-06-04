/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Experience {
  year: string;
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  xpEarned: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  abstract: string;
  details: string;
  technologies: string[];
  researchFocus: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; score: number }[];
}

export interface AchievementBadge {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  unlockedAt: string;
}

export interface OSWindow {
  id: WindowID;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type WindowID = 
  | 'welcome'
  | 'about'
  | 'experience'
  | 'projects'
  | 'research'
  | 'skills'
  | 'achievements'
  | 'terminal'
  | 'contact'
  | 'trash';

export interface TerminalLine {
  id: string;
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'warning' | 'info';
}
