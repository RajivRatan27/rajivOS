/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  FolderGit2, 
  FileCode, 
  FileText, 
  Cpu, 
  Download, 
  Mail, 
  Trophy, 
  Terminal, 
  Trash2 
} from 'lucide-react';
import { WindowID } from '../types';

interface DesktopIconProps {
  onOpenWindow: (id: WindowID) => void;
  trashCount: number;
}

export default function DesktopIcons({ onOpenWindow, trashCount }: DesktopIconProps) {
  const openFolder = (id: WindowID) => {
    onOpenWindow(id);
  };

  const icons = [
    {
      id: "projects" as WindowID,
      shortLabel: "Projects",
      label: "Projects.exe",
      icon: FolderGit2,
      color: "text-[#A25D24]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#A25D24]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "EXE",
      badgeColor: "bg-[#A25D24] text-[#F2ECE1]"
    },
    {
      id: "experience" as WindowID,
      shortLabel: "Experience",
      label: "Experience.log",
      icon: FileCode,
      color: "text-[#487A4F]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#487A4F]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "LOG",
      badgeColor: "bg-[#487A4F] text-[#F2ECE1]"
    },
    {
      id: "research" as WindowID,
      shortLabel: "Research",
      label: "Research.pdf",
      icon: FileText,
      color: "text-[#B94A48]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#B94A48]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "PDF",
      badgeColor: "bg-[#B94A48] text-[#F2ECE1]"
    },
    {
      id: "skills" as WindowID,
      shortLabel: "Skills",
      label: "Skills.sys",
      icon: Cpu,
      color: "text-[#6A605B]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#6A605B]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "SYS",
      badgeColor: "bg-[#6A605B] text-[#F2ECE1]"
    },
    {
      id: "achievements" as WindowID,
      shortLabel: "Awards",
      label: "Achievements.db",
      icon: Trophy,
      color: "text-[#C57E24]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#C57E24]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "DB",
      badgeColor: "bg-[#C57E24] text-[#F2ECE1]"
    },
    {
      id: "terminal" as WindowID,
      shortLabel: "Terminal",
      label: "Terminal.sh",
      icon: Terminal,
      color: "text-[#A25D24]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#A25D24]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "SH",
      badgeColor: "bg-[#A25D24] text-[#F2ECE1]"
    },
    {
      id: "contact" as WindowID,
      shortLabel: "Contact",
      label: "Contact.exe",
      icon: Mail,
      color: "text-[#A25D24]",
      bg: "bg-[#F2ECE1]/90 hover:bg-[#A25D24]/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: "EXE",
      badgeColor: "bg-[#A25D24] text-[#F2ECE1]"
    },
    {
      id: "trash" as WindowID,
      shortLabel: "Trash",
      label: "Trash",
      icon: Trash2,
      color: "text-[#B94A48]",
      bg: "bg-[#F2ECE1]/90 hover:bg-red-500/5",
      border: "border-[#A0968C]/30 hover:border-[#796F63]",
      badge: trashCount > 0 ? `${trashCount}` : "EMPTY",
      badgeColor: trashCount > 0 ? "bg-[#B94A48] text-[#F2ECE1] animate-pulse" : "bg-[#A0968C] text-[#F2ECE1]"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemAnim = {
    hidden: { y: 10, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-4 sm:flex sm:flex-col gap-1.5 sm:gap-[clamp(0.25rem,0.9vh,0.5rem)] p-1.5 max-w-full sm:w-[108px] font-mono relative"
    >
      {icons.map((item) => {
        const Icon = item.icon;
        const displayName = item.shortLabel;
        const extension = item.id === 'trash' ? '' : item.label.includes('.') ? '.' + item.label.split('.')[1] : '';

        return (
          <motion.button
            key={item.id}
            type="button"
            variants={itemAnim}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openFolder(item.id)}
            onDoubleClick={() => openFolder(item.id)}
            aria-label={`Open ${item.label}`}
            className={`flex flex-col items-center justify-center p-1.5 rounded-lg border ${item.bg} ${item.border} transition-colors text-center w-full min-h-[60px] sm:min-h-0 sm:h-[clamp(2.75rem,calc((100vh-15.75rem)/8),4.25rem)] cursor-pointer select-none group shadow-lg shadow-black/20 touch-manipulation active:bg-[#DFDACD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A25D24] focus-visible:ring-offset-1`}
          >
            <div className="relative pointer-events-none">
              <Icon size={24} className={`${item.color} filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] transition-transform group-hover:scale-110 sm:w-[clamp(1.2rem,3vh,1.5rem)] sm:h-[clamp(1.2rem,3vh,1.5rem)] max-sm:!w-6 max-sm:!h-6`} />
              <span className={`absolute -top-1 -right-2 text-[6px] font-bold px-1 py-0.25 rounded font-sans uppercase ${item.badgeColor}`}>
                {item.badge}
              </span>
            </div>
            
            <span className="text-[8px] sm:text-[8.5px] font-semibold text-[#413833] mt-1 sm:mt-1.5 group-hover:text-[#A25D24] max-w-full font-mono sm:font-press-start leading-tight text-center whitespace-normal break-words px-0.5 pointer-events-none">
              {displayName}
            </span>
            {extension && (
              <span className="text-[6.5px] font-mono text-[#6A605B] hidden sm:block pointer-events-none">
                {extension}
              </span>
            )}
          </motion.button>
        );
      })}
    </motion.div>
  );
}
