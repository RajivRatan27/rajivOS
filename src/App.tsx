/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OSWindow, WindowID } from './types';
import BootSequence from './components/BootSequence';
import PixelWorkspace from './components/PixelWorkspace';
import DesktopIcons from './components/DesktopIcons';
import Taskbar from './components/Taskbar';
import WindowFrame from './components/WindowFrame';

// Sub View contents
import WelcomeView from './components/WelcomeView';
import AboutView from './components/AboutView';
import ExperienceView from './components/ExperienceView';
import ProjectsView from './components/ProjectsView';
import ResearchView from './components/ResearchView';
import SkillsView from './components/SkillsView';
import AchievementsView from './components/AchievementsView';
import ContactView from './components/ContactView';
import Terminal from './components/Terminal';
import FolderExplorer from './components/FolderExplorer';

// Icons for visual details
import { Trash2, Sparkles } from 'lucide-react';
import {
  EXPERIENCES,
  PROJECTS,
  RESEARCH_PAPERS,
  SKILL_CATEGORIES,
  ACHIEVEMENTS,
} from './data';

const INITIAL_WINDOWS = (isMobile: boolean): OSWindow[] => [
  { 
    id: 'welcome', 
    title: 'Welcome to RAJIVOS', 
    icon: '👋', 
    isOpen: true, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 10, 
    x: isMobile ? 0 : 60, 
    y: isMobile ? 0 : 50, 
    width: 610, 
    height: 430 
  },
  { 
    id: 'about', 
    title: 'About_Me.txt', 
    icon: '📝', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 100, 
    y: isMobile ? 0 : 80, 
    width: 640, 
    height: 480 
  },
  { 
    id: 'experience', 
    title: 'Experience.log', 
    icon: '💼', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 130, 
    y: isMobile ? 0 : 110, 
    width: 640, 
    height: 480 
  },
  { 
    id: 'projects', 
    title: 'Projects_Dossier.exe', 
    icon: '⚙️', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 160, 
    y: isMobile ? 0 : 140, 
    width: 720, 
    height: 520 
  },
  { 
    id: 'research', 
    title: 'Research_Database.pdf', 
    icon: '🎓', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 190, 
    y: isMobile ? 0 : 170, 
    width: 640, 
    height: 480 
  },
  { 
    id: 'skills', 
    title: 'Skills_Matrix.sys', 
    icon: '⚡', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 220, 
    y: isMobile ? 0 : 200, 
    width: 560, 
    height: 490 
  },
  { 
    id: 'achievements', 
    title: 'Achievements.db', 
    icon: '🏆', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 250, 
    y: isMobile ? 0 : 230, 
    width: 640, 
    height: 480 
  },
  { 
    id: 'terminal', 
    title: 'Terminal.sh', 
    icon: '💻', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 280, 
    y: isMobile ? 0 : 260, 
    width: 660, 
    height: 430 
  },
  { 
    id: 'contact', 
    title: 'Contact_Registry.exe', 
    icon: '📬', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 310, 
    y: isMobile ? 0 : 290, 
    width: 640, 
    height: 480 
  },
  { 
    id: 'trash', 
    title: 'System Trash Bin', 
    icon: '🗑️', 
    isOpen: false, 
    isMinimized: false, 
    isMaximized: false, 
    zIndex: 1, 
    x: isMobile ? 0 : 340, 
    y: isMobile ? 0 : 320, 
    width: 450, 
    height: 330 
  }
];

const getTopVisibleWindow = (windows: OSWindow[]) =>
  windows
    .filter(w => w.isOpen && !w.isMinimized)
    .reduce((high: OSWindow | null, w) => !high || w.zIndex > high.zIndex ? w : high, null);

export default function App() {
  const [isBootComplete, setIsBootComplete] = useState(false);
  const [windows, setWindows] = useState<OSWindow[]>(() =>
    INITIAL_WINDOWS(typeof window !== 'undefined' && window.innerWidth < 640)
  );
  const [activeWindowId, setActiveWindowId] = useState<WindowID | null>('welcome');
  const [trashItems, setTrashItems] = useState([
    { name: 'unused_ideas_2024.txt', size: '1.2kb', date: '2024-11-12' },
    { name: 'mock_portfolio_template.zip', size: '2.5mb', date: '2025-01-05' },
    { name: 'copy_pasted_ai_slop_v2.code', size: '48.9kb', date: '2025-09-18' }
  ]);
  const [coffeeBoost, setCoffeeBoost] = useState(false);

  // Re-layout window positions when crossing mobile breakpoint
  useEffect(() => {
    const onResize = () => {
      const isMobileDevice = window.innerWidth < 640;
      setWindows((prev) =>
        prev.length === 0 ? INITIAL_WINDOWS(isMobileDevice) : prev
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // System actions
  const handleOpenWindow = (id: WindowID) => {
    setActiveWindowId(id);
    setWindows(prev => {
      const maxZ = prev.reduce((max, w) => Math.max(max, w.zIndex), 0);
      return prev.map(w => {
        if (w.id === id) {
          return { ...w, isOpen: true, isMinimized: false, zIndex: maxZ + 1 };
        }
        return w;
      });
    });
  };

  const handleCloseWindow = (id: WindowID) => {
    setWindows(prev => {
      const next = prev.map(w => w.id === id ? { ...w, isOpen: false } : w);
      if (activeWindowId === id) {
        const nextActive = getTopVisibleWindow(next);
        setActiveWindowId(nextActive?.id ?? null);
      }
      return next;
    });
  };

  const handleMinimizeWindow = (id: WindowID) => {
    setWindows(prev => {
      const next = prev.map(w => w.id === id ? { ...w, isMinimized: true } : w);
      if (activeWindowId === id) {
        const nextActive = getTopVisibleWindow(next);
        setActiveWindowId(nextActive?.id ?? null);
      }
      return next;
    });
  };

  const handleToggleMinimizeWindow = (id: WindowID) => {
    setWindows(prev => {
      const target = prev.find(w => w.id === id);
      if (!target) return prev;

      if (target.isMinimized) {
        const maxZ = prev.reduce((max, w) => Math.max(max, w.zIndex), 0);
        setActiveWindowId(id);
        return prev.map(w =>
          w.id === id ? { ...w, isMinimized: false, zIndex: maxZ + 1 } : w
        );
      }

      const next = prev.map(w => w.id === id ? { ...w, isMinimized: true } : w);
      const nextActive = getTopVisibleWindow(next);
      setActiveWindowId(nextActive?.id ?? null);
      return next;
    });
  };

  const handleMaximizeWindow = (id: WindowID) => {
    setWindows(prev => 
      prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)
    );
  };

  const handleFocusWindow = (id: WindowID) => {
    setActiveWindowId(id);
    setWindows(prev => {
      const currentWin = prev.find(w => w.id === id);
      const maxZ = prev.reduce((max, w) => Math.max(max, w.zIndex), 0);
      // Avoid modifying zIndex if it is already highest
      if (currentWin && currentWin.zIndex === maxZ && maxZ > 1) {
        return prev.map(w => w.id === id ? { ...w, isMinimized: false } : w);
      }
      return prev.map(w => {
        if (w.id === id) {
          return { ...w, zIndex: maxZ + 1, isMinimized: false };
        }
        return w;
      });
    });
  };

  const handleRestartSystem = () => {
    setIsBootComplete(false);
    setActiveWindowId('welcome');
    // Reinvent initial windows on restart
    const isMobileDevice = window.innerWidth < 640;
    setWindows(INITIAL_WINDOWS(isMobileDevice));
    setCoffeeBoost(false);
  };

  const handleDownloadResume = () => {
    // Elegant download toast response inside user environment
    alert("DOWNLOADING PORTFOLIO ARTIFACT:\nRajiv_Ratan_Pydi_Resume.pdf downloaded successfully!");
  };

  const handleTerminalSpecialCommand = (cmd: string) => {
    if (cmd === 'coffee') {
      setCoffeeBoost(true);
      setTimeout(() => setCoffeeBoost(false), 5000); // 5 sec peak brightness glow
    } else if (cmd === 'hire') {
      // Open contact registry as root priority
      handleOpenWindow('contact');
    }
  };

  const handleEmptyTrash = () => {
    if (trashItems.length === 0) {
      alert("Trash Bin is already fully purged.");
      return;
    }
    const confirmPurge = confirm("Are you sure you want to permanently purge these items? Unused ideas cannot be recovered!");
    if (confirmPurge) {
      setTrashItems([]);
      alert("System purged! Virtual RAM increased (+250kb).");
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#EAE4D9] text-[#413833] font-sans antialiased crt-effect">
      {/* Immersive Retro OS Scanline Filter overlay */}
      <div className="absolute inset-0 scanline opacity-10 pointer-events-none z-[99999]"></div>
      
      {/* Boot sequence loading page container */}
      <AnimatePresence mode="wait">
        {!isBootComplete ? (
          <motion.div
            key="boot"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50"
          >
            <BootSequence onComplete={() => setIsBootComplete(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className={`w-full h-full relative overflow-hidden transition-all duration-1000 ${
              coffeeBoost ? 'brightness-125 saturate-110 shadow-[inset_0_0_80px_rgba(245,158,11,0.2)]' : ''
            }`}
          >
            {/* Desktop Wallpaper Pixel workspace */}
            <PixelWorkspace
              onOpenWindow={handleOpenWindow}
              onCoffeeBoost={() => handleTerminalSpecialCommand('coffee')}
            />

            {/* Main Interactive Desktop Icons — below open windows */}
            <div className="absolute left-0 top-14 bottom-[144px] flex flex-col z-[5] pointer-events-auto p-1 sm:p-2 shrink-0 overflow-hidden w-full sm:w-auto">
              <DesktopIcons 
                onOpenWindow={handleOpenWindow} 
                trashCount={trashItems.length} 
              />
            </div>

            {/* Draggable & Resizable Active Window stack manager — above desktop icons */}
            <div className="absolute inset-0 top-12 bottom-12 overflow-hidden pointer-events-none px-4 z-20">
              {windows.map((win) => (
                <div key={win.id} className="pointer-events-auto">
                  <WindowFrame
                    id={win.id}
                    title={win.title}
                    icon={win.icon}
                    isOpen={win.isOpen}
                    isMinimized={win.isMinimized}
                    isMaximized={win.isMaximized}
                    zIndex={win.zIndex}
                    initialX={win.x}
                    initialY={win.y}
                    initialWidth={win.width}
                    initialHeight={win.height}
                    isActive={win.id === activeWindowId}
                    onFocus={() => handleFocusWindow(win.id)}
                    onMinimize={() => handleMinimizeWindow(win.id)}
                    onClose={() => handleCloseWindow(win.id)}
                    onMaximize={() => handleMaximizeWindow(win.id)}
                  >
                    {/* Render different page layouts based on window IDs */}
                    {win.id === 'welcome' && (
                      <WelcomeView 
                        onAction={handleOpenWindow} 
                        onDownloadResume={handleDownloadResume} 
                      />
                    )}
                    {win.id === 'about' && (
                      <FolderExplorer path="C:/Users/Rajiv/Documents/About_Me.txt" itemCount={1}>
                        <AboutView />
                      </FolderExplorer>
                    )}
                    {win.id === 'experience' && (
                      <FolderExplorer path="C:/Users/Rajiv/Career/Experience.log" itemCount={EXPERIENCES.length}>
                        <ExperienceView />
                      </FolderExplorer>
                    )}
                    {win.id === 'projects' && (
                      <FolderExplorer path="C:/Users/Rajiv/Projects" itemCount={PROJECTS.length}>
                        <ProjectsView />
                      </FolderExplorer>
                    )}
                    {win.id === 'research' && (
                      <FolderExplorer path="C:/Users/Rajiv/Research" itemCount={RESEARCH_PAPERS.length}>
                        <ResearchView />
                      </FolderExplorer>
                    )}
                    {win.id === 'skills' && (
                      <FolderExplorer path="C:/Users/Rajiv/System/Skills.sys" itemCount={SKILL_CATEGORIES.length}>
                        <SkillsView />
                      </FolderExplorer>
                    )}
                    {win.id === 'achievements' && (
                      <FolderExplorer path="C:/Users/Rajiv/Awards/Achievements.db" itemCount={ACHIEVEMENTS.length}>
                        <AchievementsView />
                      </FolderExplorer>
                    )}
                    {win.id === 'contact' && (
                      <FolderExplorer path="C:/Users/Rajiv/Contact_Registry" itemCount={1}>
                        <ContactView />
                      </FolderExplorer>
                    )}
                    
                    {win.id === 'terminal' && (
                      <Terminal 
                        onExecuteSpecialCommand={handleTerminalSpecialCommand} 
                        onOpenWindow={handleOpenWindow} 
                      />
                    )}

                    {win.id === 'trash' && (
                      <FolderExplorer path="C:/Users/Rajiv/Recycle_Bin" itemCount={trashItems.length}>
                        <div className="space-y-4 font-mono text-xs md:text-sm select-none">
                          <div className="bg-[#DFDACD] border-2 border-[#A0968C] rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 pixel-border">
                            <div className="flex items-center gap-3">
                              <Trash2 size={24} className="text-[#B94A48]" />
                              <div>
                                <h4 className="text-[#413833] text-xs font-press-start tracking-tight">TRASH CONTROLLER</h4>
                                <p className="text-[11px] text-[#6A605B] mt-0.5 font-sans leading-snug">
                                  Purge deprecated ideas to free virtual disk space.
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={handleEmptyTrash}
                              id="btn_empty_trash"
                              type="button"
                              className="px-3.5 py-1.5 rounded bg-[#F2ECE1] hover:bg-[#B94A48] hover:text-[#F2ECE1] border-2 border-[#B94A48] text-[#B94A48] transition-colors cursor-pointer text-xs font-bold"
                            >
                              Empty Trash Bin
                            </button>
                          </div>

                          {trashItems.length > 0 ? (
                            <div className="border-2 border-[#A0968C] rounded-lg overflow-hidden bg-[#F2ECE1]">
                              <div className="grid grid-cols-3 bg-[#DFDACD] px-4 py-2 border-b-2 border-[#A0968C] font-bold uppercase text-[9px] tracking-wider text-[#6A605B]">
                                <span>File Name</span>
                                <span>File Size</span>
                                <span>Date Deleted</span>
                              </div>
                              <div className="divide-y divide-[#A0968C]/40">
                                {trashItems.map((item, index) => (
                                  <div key={index} className="grid grid-cols-3 px-4 py-3 hover:bg-[#DFDACD]/50 text-xs text-[#413833]">
                                    <span className="truncate pr-4 text-[#B94A48]">🗑️ {item.name}</span>
                                    <span className="text-[#6A605B]">{item.size}</span>
                                    <span className="text-[#6A605B]">{item.date}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="text-center py-10 border-2 border-dashed border-[#A0968C] rounded-lg bg-[#DFDACD]/30">
                              <Sparkles size={24} className="mx-auto text-[#C57E24] animate-spin" style={{ animationDuration: '4s' }} />
                              <h4 className="text-[#413833] font-bold uppercase tracking-wide mt-3 font-press-start text-[10px]">Trash is Pristine!</h4>
                              <p className="text-xs text-[#6A605B] mt-1 font-sans">
                                Your virtual disks are clean and ready for recruitment loops.
                              </p>
                            </div>
                          )}
                        </div>
                      </FolderExplorer>
                    )}
                  </WindowFrame>
                </div>
              ))}
            </div>

            {/* Solid retro styled Bottom Taskbar */}
            <Taskbar
              windows={windows}
              activeWindowId={activeWindowId}
              onToggleMinimize={handleToggleMinimizeWindow}
              onFocusWindow={handleFocusWindow}
              onOpenWindow={handleOpenWindow}
              onRestart={handleRestartSystem}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
