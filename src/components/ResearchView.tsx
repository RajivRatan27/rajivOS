/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RESEARCH_PAPERS } from '../data';
import { BookOpen, GraduationCap, Link2, Download, ScrollText } from 'lucide-react';

export default function ResearchView() {
  return (
    <div className="space-y-6 p-1">
      {/* Research Philosophy banner block */}
      <div className="bg-[#111827] border-2 border-[#334155] rounded-xl p-4 md:p-5 flex items-start gap-3.5 shadow-lg select-none">
        <GraduationCap size={24} className="text-[#f59e0b] mt-0.5 shrink-0" />
        <div className="space-y-1">
          <h3 className="text-white text-xs md:text-sm font-press-start tracking-tight">RESEARCH FOCUS: EFFICIENCY & OBSERVABILITY</h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Rajiv's research directly answers critical system design questions: optimizing conversational LLM inference speeds, shrinking clinical domain models under 5GB using PEFT, and employing Deep Sequential networks for Syslog anomaly alerts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {RESEARCH_PAPERS.map((paper, idx) => (
          <div
            key={paper.id}
            className="bg-[#1e293b]/70 border border-slate-700/60 hover:border-[#f59e0b]/50 transition-colors rounded-xl p-5 md:p-6 shadow-md relative overflow-hidden"
            id={`research_paper_${idx}`}
          >
            {/* Top decorative IEEE-like publication number watermark */}
            <div className="absolute right-4 top-4 text-[9px] font-mono text-[#f59e0b]/80 bg-[#f59e0b]/10 border border-[#f59e0b]/35 rounded px-2 py-0.5 font-bold uppercase tracking-widest select-none">
              PREPRINT_REF_0{idx + 1}
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5 max-w-[80%]">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                  <ScrollText size={12} className="text-slate-500" />
                  <span>{paper.authors}</span>
                </div>
                <h4 className="text-sm md:text-base font-bold text-slate-50 font-sans leading-snug">
                  {paper.title}
                </h4>
              </div>

              {/* Research focus banner */}
              <div className="inline-flex items-center gap-1.5 px-2 bg-[#f59e0b]/10 border border-[#f59e0b]/35 text-[#f59e0b] rounded text-[11px] font-mono py-0.5">
                <span className="font-semibold">Core Focus:</span>
                <span>{paper.researchFocus}</span>
              </div>

              {/* Abstract narrative and description */}
              <div className="border-t border-b border-slate-800/80 py-3.5 space-y-2 font-sans">
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold block">Paper Abstract:</span>
                <p className="text-xs md:text-sm leading-relaxed text-slate-300">
                  {paper.abstract}
                </p>
              </div>

              {/* Research details reference */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
                <div className="space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase block">PREPRINT / JOURNAL ARTIFACT:</span>
                  <span className="text-slate-200 block">{paper.details}</span>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1 md:justify-end">
                  {paper.technologies.slice(0, 3).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-1.5 py-0.25 bg-[#111827] text-slate-400 rounded text-[10px] border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct links/actions */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => alert(`Launching manuscript preview draft ID: ${paper.id}.pdf ...`)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1e293b] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 transition-all text-xs font-mono cursor-pointer"
                >
                  <BookOpen size={12} />
                  <span>Read Paper</span>
                </button>
                <a
                  href="#"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-950/40 hover:bg-emerald-950/60 text-[#10b981] border border-[#10b981]/20 transition-all text-xs font-mono"
                >
                  <Download size={12} />
                  <span>Download PDF DRAF</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
