/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const bootMessages = [
    "RAJIVOS BIOS v3.5 (C) 2026 RAJIV LABS",
    "CPU: AMD Ryzen 9 7950X @ 4.5GHz / Core Cluster Active",
    "Checking System Memory: 65,536,256 KB OK",
    "Initializing Hardware Drivers...",
    "Mounting Virtual Storage Drives: /dev/sda1 -> Local Portfolio System",
    "Loading AI Models: Llama-3-8B-Instruct (4-bit QLoRA) [LOADED]",
    "Loading OpenCV Computer Vision Matrices [LOADED]",
    "Loading Research Databases & Publications [LOADED]",
    "Loading Professional Experience Logs & XP Matrices [LOADED]",
    "Compiling Skills System: Web Dev, Python, AI Eng, Cloud [SUCCESS]",
    "Establishing Secure Port Routing @ Port 3000 -> Active",
    "BOOT SUCCESSFUL. Launching RAJIVOS Graphical User Interface..."
  ];

  useEffect(() => {
    let currentLineIndex = 0;
    const lineTimer = setInterval(() => {
      if (currentLineIndex < bootMessages.length) {
        const nextLine = bootMessages[currentLineIndex];
        if (nextLine) {
          setLines(prev => [...prev, nextLine]);
        }
        currentLineIndex++;
      } else {
        clearInterval(lineTimer);
      }
    }, 250);

    return () => clearInterval(lineTimer);
  }, []);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setIsDone(true);
          return 100;
        }
        // Rapid but realistic intervals
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(progressTimer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  // When boot finishes naturally, wait 300ms then trigger landing
  useEffect(() => {
    if (isDone) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [isDone, onComplete]);

  return (
    <div className="fixed inset-0 bg-[#020617] text-[#22C55E] font-mono p-4 md:p-8 flex flex-col justify-between z-50 select-none crt-effect">
      {/* Top Header info */}
      <div className="space-y-4 max-w-4xl">
        <div className="flex items-center justify-between border-b border-[#334155] pb-2 text-[#cbd5e1] text-xs">
          <span className="font-press-start text-[10px] text-[#f59e0b]">RAJIV LABS BOOT UTILITY</span>
          <span>SYSTEM_TIME: {new Date().toISOString()}</span>
        </div>

        <div className="space-y-1.5 min-h-[320px] text-sm md:text-base leading-relaxed">
          {lines.map((line, idx) => {
            if (!line) return null;
            let className = "text-[#22c55e]";
            if (line.includes("C) 2026")) className = "text-[#cbd5e1] font-semibold";
            if (line.includes("LOADED")) className = "text-[#38bdf8]";
            if (line.includes("SUCCESS") || line.includes("BOOT SUCCESSFUL")) className = "text-[#10b981] font-bold";
            if (line.includes("Llama-3")) className = "text-[#f59e0b]";

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.1 }}
                className={className}
              >
                <span>&gt; {line}</span>
              </motion.div>
            );
          })}
          <span className="inline-block w-2.5 h-4 bg-[#22C55E] terminal-cursor ml-1"></span>
        </div>
      </div>

      {/* Progress & Bottom action bar */}
      <div className="max-w-4xl w-full mx-auto space-y-4 pb-8">
        <div className="space-y-2">
          <div className="flex justify-between text-xs md:text-sm font-press-start text-[#38bdf8]">
            <span>SYSTEM BOOT PROGRESS</span>
            <span>{progress}%</span>
          </div>
          {/* Custom retro block loading bar */}
          <div className="h-6 w-full border-2 border-[#334155] p-0.5 bg-[#0b0f19] flex">
            <div
              className="h-full bg-gradient-to-r from-[#22c55e] to-[#38bdf8] transition-all duration-100 ease-out flex items-center justify-end pr-2 overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {progress > 15 && (
                <span className="text-[#020617] text-[9px] font-bold select-none font-sans">
                  RUNNING
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#334155]/60">
          <div className="text-xs text-[#cbd5e1]/60 flex items-center gap-1">
            <span>Press </span>
            <kbd className="px-1.5 py-0.5 bg-[#1e293b] border border-[#334155] text-white rounded text-[10px]">
              ESC
            </kbd>
            <span> or click skip to directly explore.</span>
          </div>

          <button
            onClick={onComplete}
            id="btn_skip_boot"
            className="flex items-center gap-2 px-4 py-2 bg-[#1e293b] hover:bg-[#334155] text-white border border-[#475569] hover:border-[#38bdf8] text-xs font-press-start rounded transition-all cursor-pointer shadow-[2px_2px_0px_rgba(56,189,248,0.4)] active:translate-y-0.5"
          >
            <Play size={12} className="text-[#38bdf8]" />
            <span>SKIP BOOT</span>
          </button>
        </div>
      </div>
    </div>
  );
}
