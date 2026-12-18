/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ACHIEVEMENTS } from '../data';
import Highlight from './Highlight';
import { 
  FileSpreadsheet, 
  Trophy, 
  BookOpen, 
  Cpu, 
  Award, 
  Cloud, 
  Users,
  Rocket,
  GitMerge,
  Network
} from 'lucide-react';

export default function AchievementsView() {
  const iconMap: Record<string, any> = {
    FileSpreadsheet: FileSpreadsheet,
    Trophy: Trophy,
    BookOpen: BookOpen,
    Cpu: Cpu,
    Award: Award,
    Cloud: Cloud,
    Users: Users,
    Rocket: Rocket,
    GitMerge: GitMerge,
    Network: Network
  };

  return (
    <div className="space-y-6 p-1 text-slate-200">
      {/* Short introduction header */}
      <div className="border border-slate-800 bg-[#111827] rounded-xl p-4 flex items-center justify-between shadow-lg select-none">
        <div className="space-y-1">
          <h3 className="text-[#f59e0b] text-xs font-press-start font-black text-[9px] sm:text-[10px] tracking-tight">COLLECTIBLE REPUTATION BADGES</h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Career milestones, shipped products, certifications and research.
          </p>
        </div>
        <div className="text-right hidden sm:block shrink-0 pl-4">
          <span className="text-[9px] font-mono text-slate-500 block">SYSTEM LOAD:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">{ACHIEVEMENTS.length}/{ACHIEVEMENTS.length} UNLOCKED</span>
        </div>
      </div>

      {/* Grid of badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((badge, idx) => {
          const IconComponent = iconMap[badge.iconName] || Trophy;

          return (
            <div
              key={badge.id}
              className="bg-slate-900 border-2 border-slate-800 hover:border-[#38bdf8] p-4 rounded-xl flex flex-col justify-between hover:scale-103 active:scale-97 transition-all duration-200 cursor-default select-none group relative overflow-hidden shadow-md"
              id={`achievement_${badge.id}`}
            >
              <div className="space-y-3.5">
                {/* Shiny gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#38bdf8]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                {/* Badge Category and Icon block */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                  <span className="text-[9px] font-mono font-bold text-[#cbd5e1]/40 uppercase tracking-widest leading-none">
                    {badge.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#f59e0b] leading-none">
                    {badge.unlockedAt}
                  </span>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="p-2 bg-[#1e293b] text-[#38bdf8] rounded-xl border border-[#334155]/60 flex items-center justify-center shrink-0 w-11 h-11 transform group-hover:-rotate-6 transition-transform">
                    <IconComponent size={22} className="group-hover:scale-110 transition-transform" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white leading-tight font-sans">
                      {badge.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-400 font-sans">
                      <Highlight text={badge.description} />
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Badge seal stamp */}
              <div className="mt-4 pt-2 border-t border-dashed border-slate-800/80 flex items-center justify-between text-[10px] font-mono">
                <span className="text-[#10b981] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full inline-block animate-ping"></span>
                  <span>UNLOCKED</span>
                </span>
                <span className="text-slate-500">ID: RRP-0{idx}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
