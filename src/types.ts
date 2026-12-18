/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Experience {
  year: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  responsibilities: string[];
  /** Short headline wins shown as "loot" chips, e.g. "+70% coverage" */
  loot?: string[];
  stack?: string[];
  xpEarned: number;
}

export interface Project {
  id: string;
  title: string;
  /** One-line category, e.g. "AI-Assisted Full-Stack App" */
  kind: string;
  description: string;
  status?: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  abstract: string;
  details: string;
  technologies: string[];
  researchFocus: string;
  /** Peer-reviewed and published (vs. preprint / in progress) */
  published?: boolean;
  /** Short venue badge, e.g. "IEEE" */
  venue?: string;
  url?: string;
}

export interface SkillCategory {
  category: string;
  /** Short flavour line shown under the category name */
  blurb: string;
  skills: string[];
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
