/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SKILL_CATEGORIES, EXPERIENCES, PROJECTS } from '../data';
import { Backpack, Sparkles } from 'lucide-react';

export default function SkillsView() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const totalItems = SKILL_CATEGORIES.reduce((n, c) => n + c.skills.length, 0);

  // Where has this skill actually been used? Looks it up in jobs and projects.
  const usedIn = (skill: string) => {
    const key = skill.replace(/\.js$/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z])${key}(?![a-z])`, 'i');
    const hits: string[] = [];
    EXPERIENCES.forEach((e) => {
      const text = [...(e.stack ?? []), ...e.responsibilities].join(' ');
      if (re.test(text)) hits.push(`${e.role} @ ${e.company}`);
    });
    PROJECTS.forEach((p) => {
      const text = [...p.technologies, ...p.highlights, p.description].join(' ');
      if (re.test(text)) hits.push(p.title);
    });
    return Array.from(new Set(hits));
  };

  const hits = activeSkill ? usedIn(activeSkill) : [];

  return (
    <div className="space-y-5 p-1">
      {/* Character sheet header */}
      <div className="bg-slate-900/60 border-2 border-[#334155] rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4 shadow-lg select-none">
        <div className="w-14 h-14 rounded-full bg-[#38bdf8]/10 border-2 border-dashed border-[#38bdf8] flex items-center justify-center text-[#38bdf8] shrink-0">
          <Backpack size={26} />
        </div>
        <div className="space-y-1.5 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span className="text-[9px] font-press-start bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 px-2 py-0.5 rounded tracking-tight">
              CLASS: FULL-STACK + AI
            </span>
            <span className="text-[10px] font-mono text-slate-400">{totalItems} items equipped</span>
          </div>
          <h3 className="text-[#f8fafc] text-sm font-bold font-press-start tracking-tight">INVENTORY</h3>
          <p className="text-xs text-slate-400 leading-tight">
            Click any item to see where it has been used.
          </p>
        </div>
      </div>

      {/* Item inspector */}
      <div className="border border-dashed border-[#f59e0b]/40 bg-[#f59e0b]/5 rounded-xl p-3 flex gap-3 items-start min-h-[64px] font-mono text-xs">
        <Sparkles size={18} className="text-[#f59e0b] mt-0.5 shrink-0" />
        {activeSkill ? (
          <div className="space-y-1">
            <div className="text-[#f59e0b] font-bold">{activeSkill}</div>
            {hits.length ? (
              <div className="text-slate-300">Used in: {hits.join(' · ')}</div>
            ) : (
              <div className="text-slate-400">In the toolkit, ready to equip.</div>
            )}
          </div>
        ) : (
          <div className="text-slate-400 self-center">Select an item to inspect it.</div>
        )}
      </div>

      {/* Inventory bags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div
            key={idx}
            className="parchment-card border border-[#334155]/60 bg-slate-900/60 rounded-xl p-4 space-y-3 shadow-md hover:border-slate-600 transition-colors"
            id={`skill_cat_${idx}`}
          >
            <div className="border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-[#f59e0b] text-xs">▼</span>
                <h4 className="text-sm font-bold font-mono text-[#cbd5e1] uppercase tracking-wide">
                  {category.category}
                </h4>
                <span className="text-[9px] font-mono text-slate-500 ml-auto">
                  {category.skills.length} items
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 pl-5">{category.blurb}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((s) => {
                const active = activeSkill === s;
                return (
                  <button
                    key={s}
                    onClick={() => setActiveSkill(active ? null : s)}
                    className={`px-2 py-1 rounded text-xs font-mono border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#f59e0b]/15 border-[#f59e0b]/60 text-[#f59e0b]'
                        : 'bg-[#1e293b] border-[#334155]/60 text-slate-300 hover:border-[#38bdf8] hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
