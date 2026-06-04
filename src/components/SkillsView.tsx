/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SKILL_CATEGORIES } from '../data';
import { Star, Shield, HelpCircle, Trophy, Terminal } from 'lucide-react';

export default function SkillsView() {
  return (
    <div className="space-y-6 p-1">
      {/* RPG Profile Attributes Sheet Header */}
      <div className="bg-gradient-to-r from-slate-900 to-[#111827] border-2 border-[#334155] rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-lg select-none">
        {/* Retro badge/avatar representation */}
        <div className="w-16 h-16 rounded-full bg-[#38bdf8]/10 border-2 border-dashed border-[#38bdf8] flex items-center justify-center text-3xl font-bold text-[#38bdf8] shrink-0 transform hover:rotate-45 transition-transform">
          Ω
        </div>
        
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span className="text-[9px] font-press-start bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 px-2 py-0.5 rounded font-black tracking-tight">
              ROLE: ARCHITECT
            </span>
            <span className="text-[10px] font-mono text-slate-400">Class: AI Engineer Specialist</span>
          </div>
          <h3 className="text-[#f8fafc] text-sm md:text-md font-bold font-press-start tracking-tight">
            Level 36 Coding Spellcaster
          </h3>
          <p className="text-xs text-slate-400 font-sans leading-tight">
            Technical attributes compiled from fullstack repositories, academic preprints, and client products.
          </p>
        </div>
      </div>

      {/* Main Grid displaying categories as card sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            key={idx}
            className="border border-[#334155]/60 bg-[#111827]/60 rounded-xl p-4 space-y-3 shadow-md hover:border-slate-600 transition-colors"
            id={`skill_cat_${idx}`}
          >
            {/* Category header with folder design effect */}
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
              <span className="text-[#f59e0b] text-xs">▼</span>
              <h4 className="text-sm font-bold font-mono text-[#cbd5e1] uppercase tracking-wide">
                {category.category}
              </h4>
              <span className="text-[8px] font-mono text-slate-500 ml-auto uppercase bg-slate-800 px-1.5 py-0.25 rounded">
                METRIC: OK
              </span>
            </div>

            {/* List of skill bars */}
            <div className="space-y-2.5">
              {category.skills.map((s, sIdx) => {
                let badgeColor = "bg-slate-800 text-slate-300";
                if (s.score >= 92) badgeColor = "bg-[#22c55e]/15 border border-[#22c55e]/25 text-[#22c55e] font-semibold";
                else if (s.score >= 88) badgeColor = "bg-[#38bdf8]/15 border border-[#38bdf8]/25 text-[#38bdf8]";
                
                return (
                  <div key={sIdx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#f8fafc] font-medium">{s.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.25 rounded ${badgeColor}`}>
                        {s.score}/100 ATTR
                      </span>
                    </div>

                    {/* Progress Bar with segment overlays */}
                    <div className="rpg-bar rounded-sm overflow-hidden">
                      <div
                        className="rpg-fill transition-all duration-500"
                        style={{ width: `${s.score}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Special RPG Buffs Info */}
        <div className="border border-dashed border-[#f59e0b]/40 bg-[#f59e0b]/5 rounded-xl p-4 flex gap-3 h-full items-start">
          <Shield size={24} className="text-[#f59e0b] mt-0.5 shrink-0" />
          <div className="space-y-1 font-mono text-[11px] md:text-xs">
            <h5 className="font-bold text-[#f59e0b] uppercase font-press-start text-[8px] sm:text-[9px] tracking-tight">ACTIVE STATUS_BUFF: STACK_MULTIPLIER</h5>
            <p className="text-slate-400 font-sans leading-normal">
              +15% efficiency boost granted to web performance scores (React compile buffers), and model optimization frameworks. Rajiv thrives inside collaborative sprint environments and high-tempo Agile workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
