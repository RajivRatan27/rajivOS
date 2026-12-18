/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Github, ExternalLink, Terminal, ChevronDown, ChevronUp, FileCode, Globe } from 'lucide-react';
import Highlight from './Highlight';

type Filter = 'all' | 'live' | 'ai' | 'oss';

const FILTERS: { id: Filter; label: string; test: (p: Project) => boolean }[] = [
  { id: 'all', label: 'ALL', test: () => true },
  { id: 'live', label: 'LIVE', test: (p) => p.status === 'Live' },
  { id: 'ai', label: 'AI / ML', test: (p) => /ai|vision|llama|ml|anomaly/i.test(p.kind + p.title) },
  { id: 'oss', label: 'OPEN SOURCE', test: (p) => /open-source/i.test(p.kind) }
];

const statusStyle = (status: string) => {
  if (status === 'Live') return 'bg-[#22c55e]/10 border-[#22c55e]/30 text-[#22c55e]';
  if (status.includes('OSS')) return 'bg-[#a78bfa]/10 border-[#a78bfa]/30 text-[#a78bfa]';
  return 'bg-amber-500/10 border-amber-500/30 text-[#f59e0b]';
};

export default function ProjectsView() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(PROJECTS[0]?.id ?? null);
  const [filter, setFilter] = useState<Filter>('all');

  const visible = PROJECTS.filter(FILTERS.find((f) => f.id === filter)!.test);

  return (
    <div className="space-y-4 p-1">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Terminal size={14} className="text-[#38bdf8]" />
          <span>SELECT A FILE TO OPEN IT</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const count = PROJECTS.filter(f.test).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-2 py-0.5 rounded border text-[10px] font-mono cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#38bdf8]/15 border-[#38bdf8]/60 text-[#38bdf8]'
                    : 'border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        {visible.map((proj) => {
          const isExpanded = expandedProjectId === proj.id;

          return (
            <div
              key={proj.id}
              className={`parchment-card border-2 rounded-xl transition-all overflow-hidden bg-slate-900/60 ${
                isExpanded
                  ? 'border-[#38bdf8]/80 shadow-[0_4px_20px_rgba(56,189,248,0.15)] bg-slate-900/90'
                  : 'border-slate-800 hover:border-slate-700/80 shadow-md'
              }`}
            >
              {/* Header */}
              <div
                onClick={() => setExpandedProjectId(isExpanded ? null : proj.id)}
                className="p-4 flex items-center justify-between gap-3 cursor-pointer select-none"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-lg shrink-0 ${isExpanded ? 'bg-[#38bdf8]/10 text-[#38bdf8]' : 'bg-slate-800/80 text-slate-400'}`}>
                    {proj.liveUrl ? <Globe size={20} /> : <FileCode size={20} />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white text-sm md:text-base font-mono truncate">
                        {proj.title}
                      </span>
                      {proj.status && (
                        <span className={`text-[9px] font-press-start uppercase tracking-tight px-1.5 py-0.5 rounded border ${statusStyle(proj.status)}`}>
                          {proj.status}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-[#38bdf8]/70 mt-0.5">{proj.kind}</p>
                    {!isExpanded && (
                      <p className="text-slate-400 text-xs mt-1 truncate max-w-lg">{proj.description}</p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 text-slate-400">
                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {/* Details */}
              {isExpanded && (
                <div className="px-4 pb-5 border-t border-slate-800 pt-4 space-y-4 text-xs md:text-sm">
                  <p className="text-slate-300 leading-relaxed"><Highlight text={proj.description} /></p>

                  <ul className="space-y-1.5">
                    {proj.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2 items-start text-xs leading-relaxed text-slate-300">
                        <span className="text-[#22c55e] font-bold select-none mt-0.5 shrink-0">&gt;</span>
                        <span><Highlight text={h} /></span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#1e293b] border border-[#334155]/60 text-slate-300 text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(proj.liveUrl || proj.githubUrl) && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#10b981]/15 hover:bg-[#10b981]/25 text-[#10b981] hover:text-emerald-400 rounded-md border border-[#10b981]/25 transition-colors text-xs font-mono"
                        >
                          <ExternalLink size={13} />
                          <span>Open {proj.liveLabel ?? 'live site'}</span>
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-[#cbd5e1] hover:text-white rounded-md border border-slate-700 transition-colors text-xs font-mono"
                        >
                          <Github size={13} />
                          <span>Source code</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
