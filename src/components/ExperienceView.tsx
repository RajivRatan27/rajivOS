/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EXPERIENCES } from '../data';
import { Briefcase, Calendar, Star, CircleAlert, MapPin, Gem } from 'lucide-react';
import Highlight from './Highlight';

export default function ExperienceView() {
  const totalXP = EXPERIENCES.reduce((sum, exp) => sum + exp.xpEarned, 0);
  const level = Math.floor(totalXP / 1000) + 1;
  const currentRank = `Lvl ${level} - Software Engineer`;
  const nextLevelXP = level * 1000;
  const progress = Math.round(((totalXP % 1000) / 1000) * 100);

  return (
    <div className="space-y-6 p-1">
      {/* Gamified XP Indicator panel */}
      <div className="bg-slate-900/60 border-2 border-[#334155]/80 rounded-xl p-4 md:p-5 flex flex-col xl:flex-row items-center justify-between gap-4 shadow-lg select-none">
        <div className="space-y-1 text-center xl:text-left min-w-0">
          <div className="text-[10px] sm:text-xs font-press-start text-[#f59e0b] tracking-wide flex items-center justify-center xl:justify-start gap-1">
            <Star size={12} className="text-[#f59e0b] fill-[#f59e0b]" />
            <span>CAREER LEVEL</span>
          </div>
          <h2 className="text-[#f8fafc] text-sm md:text-md font-bold font-press-start tracking-tight mt-1.5">
            {currentRank}
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            {EXPERIENCES.length} roles · {new Set(EXPERIENCES.map((e) => e.company)).size} companies · {totalXP}/{nextLevelXP} XP to next level
          </p>
          <div className="rpg-bar rounded-sm overflow-hidden mt-2 max-w-xs mx-auto xl:mx-0">
            <div className="rpg-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center bg-slate-800/80 border border-slate-700/50 rounded-lg p-3 shrink-0 min-w-[150px]">
          <span className="text-[10px] font-mono font-bold text-[#22c55e]">TOTAL EXPERIENCE LOGGED</span>
          <span className="text-2xl font-press-start font-black text-[#22c55e] tracking-tight mt-1">
            +{totalXP}
            <span className="text-xs font-mono text-slate-400 font-normal ml-1">XP</span>
          </span>
        </div>
      </div>

      {/* Styled timeline */}
      <div className="relative border-l-2 border-[#334155]/80 pl-6 ml-4 space-y-8 py-2">
        {EXPERIENCES.map((exp, idx) => (
          <div key={idx} className="relative group" id={`exp_item_${idx}`}>
            {/* Timeline dot marker icon */}
            <div className="absolute -left-[35px] top-0.5 bg-[#111827] border-2 border-[#38bdf8] w-5 h-5 rounded-full flex items-center justify-center transition-transform group-hover:scale-125 z-10">
              <Briefcase size={10} className="text-[#38bdf8]" />
            </div>

            {/* Exp Details content */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800 pb-2">
                <div>
                  <span className="text-xs font-press-start text-[#38bdf8] font-bold">
                    {exp.company}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    {exp.role}
                  </h3>
                  {exp.location && (
                    <span className="flex items-center gap-1 text-[11px] text-slate-500 font-mono mt-0.5">
                      <MapPin size={11} /> {exp.location}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs text-slate-400 font-mono bg-[#111827] border border-slate-800/80 rounded px-2.5 py-0.5 self-start sm:self-center">
                  <Calendar size={12} className="text-slate-500" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="list-none space-y-1.5 text-xs md:text-sm text-slate-300">
                {exp.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="flex gap-2 items-start text-xs leading-relaxed">
                    <span className="text-[#22c55e] font-bold select-none mt-0.5 shrink-0">&gt;</span>
                    <span><Highlight text={resp} /></span>
                  </li>
                ))}
              </ul>

              {/* Loot: headline wins */}
              {exp.loot && exp.loot.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {exp.loot.map((l) => (
                    <span key={l} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#f59e0b]/10 border border-[#f59e0b]/30 text-[#f59e0b] text-[11px] font-mono">
                      <Gem size={11} /> {l}
                    </span>
                  ))}
                </div>
              )}

              {exp.stack && (
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-[#1e293b] border border-[#334155]/60 text-stone-600 text-[11px] font-mono">{t}</span>
                  ))}
                </div>
              )}

              {/* XP Earned Indicator Tag */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#10b981]/10 border border-[#10b981]/25 text-[#10b981] rounded-md text-xs font-mono select-none">
                <CircleAlert size={12} />
                <span>Quest reward: <strong>+{exp.xpEarned} XP</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
