/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Linkedin, 
  Github, 
  Mail, 
  RefreshCw, 
  Volume2, 
  VolumeX, 
  Wifi, 
  FolderGit2, 
  FileCode, 
  Trophy, 
  Terminal, 
  Cpu, 
  Power 
} from 'lucide-react';
import { OSWindow, WindowID } from '../types';
import { PERSONAL_BIO } from '../data';
import { ambientPlayer } from '../utils/ambientPlayer';

interface TaskbarProps {
  windows: OSWindow[];
  activeWindowId: WindowID | null;
  onToggleMinimize: (id: WindowID) => void;
  onFocusWindow: (id: WindowID) => void;
  onOpenWindow: (id: WindowID) => void;
  onRestart: () => void;
}

export default function Taskbar({ 
  windows, 
  activeWindowId, 
  onToggleMinimize, 
  onFocusWindow, 
  onOpenWindow,
  onRestart 
}: TaskbarProps) {
  const [timeStr, setTimeStr] = useState('');
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Sync music status with procedural Web Audio engine
  useEffect(() => {
    const handleStateChange = (playing: boolean) => {
      setIsMusicPlaying(playing);
    };
    ambientPlayer.registerListener(handleStateChange);
    return () => ambientPlayer.unregisterListener(handleStateChange);
  }, []);

  // Sync clock to actual system time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const openWindows = windows.filter(w => w.isOpen);

  // Close start menu when clicking outside is safe or when an action completes
  const handleStartMenuAction = (action: () => void) => {
    action();
    setIsStartMenuOpen(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 taskbar z-50 flex items-center justify-between px-3 md:px-4 font-mono select-none">
      {/* Start Button & Left Side Items */}
      <div className="flex items-center gap-2 relative">
        <button
          onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
          className={`flex items-center gap-1.5 h-9 px-3 bg-[#A25D24] border-2 border-[#C6BFAE] text-[#F5EFEB] font-mono font-bold hover:bg-[#C57E24] active:bg-[#78350f] transition-all cursor-pointer shadow-[1px_1px_0_#796F63] ${
            isStartMenuOpen 
              ? '!bg-[#78350f] border-[#796F63] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.4)] text-[#F5EFEB]' 
              : ''
          }`}
        >
          <span className="text-xs">⚡</span>
          <span className="font-bold italic tracking-tighter text-[9px] font-press-start">START</span>
        </button>

        {/* Start Menu Dropdown */}
        <AnimatePresence>
          {isStartMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute bottom-14 left-0 w-72 bg-[#F2ECE1] border-2 border-[#796F63] rounded-lg shadow-2xl p-2.5 z-50 flex flex-col gap-2 font-mono overflow-hidden"
            >
              {/* Profile Card Header */}
              <div className="bg-[#DFDACD] p-2.5 rounded border border-[#A0968C]/50 flex items-center gap-2.5 text-[#413833]">
                <div className="w-10 h-10 rounded bg-[#A25D24] flex items-center justify-center font-press-start text-[#F2ECE1] font-bold text-xs select-none">
                  RR
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#413833] font-press-start leading-none truncate max-w-[180px]">
                    Rajiv Ratan
                  </h4>
                  <p className="text-[9px] text-[#6A605B] mt-1 italic font-sans">
                    AI Engineer & Full-Stack
                  </p>
                </div>
              </div>

              <div className="text-[9px] text-[#A25D24] font-semibold px-1 mt-1">PROGRAMS</div>

              {/* Launcher items */}
              <div className="grid grid-cols-2 gap-1.5 border-b border-[#A0968C]/30 pb-2">
                <button
                  onClick={() => handleStartMenuAction(() => onOpenWindow('terminal'))}
                  className="flex items-center gap-2 p-1.5 rounded bg-[#DFDACD] hover:bg-[#A25D24]/10 text-[#4a3f35] hover:text-[#A25D24] border border-[#C6BFAE] text-xs transition-colors cursor-pointer text-left"
                >
                  <Terminal size={14} />
                  <span>Terminal.sh</span>
                </button>
                <button
                  onClick={() => handleStartMenuAction(() => onOpenWindow('projects'))}
                  className="flex items-center gap-2 p-1.5 rounded bg-[#DFDACD] hover:bg-[#A25D24]/10 text-[#4a3f35] hover:text-[#A25D24] border border-[#C6BFAE] text-xs transition-colors cursor-pointer text-left"
                >
                  <FolderGit2 size={14} />
                  <span>Projects.exe</span>
                </button>
                <button
                  onClick={() => handleStartMenuAction(() => onOpenWindow('experience'))}
                  className="flex items-center gap-2 p-1.5 rounded bg-[#DFDACD] hover:bg-[#A25D24]/10 text-[#4a3f35] hover:text-[#A25D24] border border-[#C6BFAE] text-xs transition-colors cursor-pointer text-left"
                >
                  <FileCode size={14} />
                  <span>Career.log</span>
                </button>
                <button
                  onClick={() => handleStartMenuAction(() => onOpenWindow('skills'))}
                  className="flex items-center gap-2 p-1.5 rounded bg-[#DFDACD] hover:bg-[#A25D24]/10 text-[#4a3f35] hover:text-[#A25D24] border border-[#C6BFAE] text-xs transition-colors cursor-pointer text-left"
                >
                  <Cpu size={14} />
                  <span>Skills.sys</span>
                </button>
              </div>

              {/* Direct Social Links */}
              <div className="flex flex-col gap-1 border-b border-[#A0968C]/30 pb-2 text-xs">
                <a
                  href={PERSONAL_BIO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-1.5 rounded hover:bg-[#DFDACD] text-[#6A605B] hover:text-black transition-colors"
                >
                  <Github size={14} className="text-[#6A605B]" />
                  <span>GitHub Profile</span>
                </a>
                <a
                  href={PERSONAL_BIO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-1.5 rounded hover:bg-[#DFDACD] text-[#6A605B] hover:text-black transition-colors"
                >
                  <Linkedin size={14} className="text-[#A25D24]" />
                  <span>LinkedIn Connections</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_BIO.email}`}
                  className="flex items-center gap-3 p-1.5 rounded hover:bg-[#DFDACD] text-[#6A605B] hover:text-black transition-colors"
                >
                  <Mail size={14} className="text-[#C57E24]" />
                  <span>Email: rrratan123@gmail</span>
                </a>
              </div>

              {/* System controllers */}
              <div className="flex gap-1">
                <button
                  onClick={() => handleStartMenuAction(onRestart)}
                  className="flex-1 flex items-center justify-center gap-2 p-1.5 rounded bg-[#fef2f2] hover:bg-red-100 border border-red-200 text-red-700 transition-colors text-xs cursor-pointer"
                >
                  <RefreshCw size={13} className="animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Restart BIOS</span>
                </button>
                <button
                  onClick={() => handleStartMenuAction(() => onOpenWindow('welcome'))}
                  className="flex-1 flex items-center justify-center gap-2 p-1.5 rounded bg-[#DFDACD] hover:bg-[#C6BFAE] border border-[#C6BFAE] text-[#413833] text-xs cursor-pointer"
                >
                  <Power size={13} className="text-[#C57E24]" />
                  <span>Hero Center</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vertical Separator */}
        <div className="w-0.5 h-6 bg-[#A0968C]/40 mx-1 md:mx-2 hidden sm:block"></div>

        {/* Opened Window Tabs */}
        <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto max-w-[60vw]">
          {openWindows.map((win) => {
            const isActive = win.id === activeWindowId;
            return (
              <button
                key={win.id}
                onClick={() => {
                  if (isActive) {
                    onToggleMinimize(win.id);
                  } else {
                    onFocusWindow(win.id);
                  }
                }}
                className={`flex items-center gap-1 px-3 py-1 text-xs select-none border rounded transition-all max-w-[130px] truncate cursor-pointer ${
                  isActive
                    ? 'bg-[#F2ECE1] text-[#A25D24] border-[#796F63] font-bold font-press-start text-[8px] sm:text-[9px] shadow-[inset_0_2px_0_rgba(162,93,36,0.3)]'
                    : 'bg-[#DFDACD] hover:bg-[#F2ECE1] border-[#A0968C]/40 text-[#4a3f35] hover:text-[#413833]'
                }`}
              >
                <span className="text-[10px] sm:text-xs">{win.icon}</span>
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Date/Time Indicator & Right Utilities */}
      <div className="flex items-center gap-3">
        {/* Memory/CPU Usage Indicators */}
        <div className="hidden md:flex items-center gap-2.5 text-[10px] text-[#6A605B] border border-[#A0968C]/30 rounded-md px-2.5 py-1 bg-[#DFDACD]/40">
          <div className="flex items-center gap-1 bg-[#F2ECE1] border border-[#A0968C]/20 px-1.5 py-0.5 rounded text-[#487A4F]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#487A4F]"></span>
            <span>CPU: 14%</span>
          </div>
          <div className="flex items-center gap-1 bg-[#F2ECE1] border border-[#A0968C]/20 px-1.5 py-0.5 rounded text-[#A25D24]">
            <span>RAM: 48MB</span>
          </div>
        </div>

        {/* Mini icons box style */}
        <div className="flex items-center gap-2 bg-[#DFDACD] border border-[#A0968C] rounded-md px-2.5 py-1 relative">
          <Wifi size={13} className="text-[#487A4F]" />
          
          <button
            type="button"
            onClick={() => ambientPlayer.toggleMute()}
            className="p-1 -m-1 rounded hover:bg-[#F2ECE1]/20 text-[#A25D24] active:scale-90 transition-all cursor-pointer flex items-center justify-center relative group"
            title={isMusicPlaying ? "Mute Ambient Synth" : "Unmute Ambient Synth"}
          >
            {isMusicPlaying ? (
              <Volume2 size={13} className="text-[#A25D24] animate-pulse" />
            ) : (
              <VolumeX size={13} className="text-[#6A605B]" />
            )}
            
            {/* Custom high-contrast tooltip */}
            <span className="absolute bottom-8 right-0 bg-[#F2ECE1] text-[#413833] text-[9px] font-mono px-1.5 py-0.5 rounded border border-[#A0968C] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md z-[60]">
              {isMusicPlaying ? "AMBIENT MUSIC: ON" : "AMBIENT MUSIC: OFF"}
            </span>
          </button>
          
          <div className="w-px h-3.5 bg-[#A0968C]/60"></div>

          {/* Clock Display */}
          <span className="text-xs font-semibold text-[#413833] font-press-start text-[10px] tracking-tight">
            {timeStr || '7:57 PM'}
          </span>
        </div>
      </div>
    </div>
  );
}
