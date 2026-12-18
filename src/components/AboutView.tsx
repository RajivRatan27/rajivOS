/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PERSONAL_BIO } from '../data';
import { User, ShieldAlert, Award, Compass, Zap } from 'lucide-react';
import Highlight from './Highlight';

export default function AboutView() {
  const highlights = [
    { icon: Compass, title: "Now", desc: "Software Engineer at Cliperact, Bengaluru: media analytics, data pipelines and full-stack features." },
    { icon: Zap, title: "How I build", desc: "Start from the data model and the API contract, keep components small and reusable, review carefully, and ship in steps I can measure and roll back." },
    { icon: Award, title: "Credentials", desc: "AWS Cloud Practitioner, Google Cloud Engineer Track, Cisco CCNAv7. Patent filed for MediScan." },
    { icon: ShieldAlert, title: "Shipped", desc: "Production video summarizer, a client analytics dashboard, and live sites you can open from Projects." }
  ];

  return (
    <div className="font-sans flex flex-col gap-6 p-1 text-slate-200">
      {/* Upper Segment: Welcome header and styled profile avatar */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-24 h-24 rounded-lg bg-gradient-to-tr from-emerald-600 to-indigo-600 hover:scale-105 transition-transform flex items-center justify-center border-2 border-[#38bdf8] shadow-lg shrink-0 select-none">
          <User size={48} className="text-[#f8fafc]" />
        </div>
        
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-press-start text-xs text-[#22c55e] bg-[#22c55e]/10 border border-[#22c55e]/20 px-2 py-0.5 rounded">
              ENGINEER_MODULE_ACTIVE
            </span>
            <span className="font-mono text-xs text-[#cbd5e1]/40">UID: 985-RRP-2026</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#f8fafc] tracking-tight">
            {PERSONAL_BIO.name}
          </h2>
          <p className="text-xs md:text-sm font-mono text-[#38bdf8] font-semibold">
            {PERSONAL_BIO.role}
          </p>
        </div>
      </div>

      {/* Main Narrative */}
      <div className="parchment-card border border-slate-700/50 bg-slate-900/60 rounded-lg p-4 font-normal text-xs md:text-sm leading-relaxed text-slate-300 whitespace-pre-wrap space-y-3">
        <Highlight text={PERSONAL_BIO.aboutMe} />
      </div>

      {/* Core Specialties Highlight Matrix */}
      <div className="space-y-3 mt-2">
        <h3 className="font-mono text-xs uppercase tracking-wider text-[#cbd5e1]/50 font-bold">
          SYSTEM SPECIALTIES
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex gap-3 p-3 bg-slate-800/40 border border-slate-700/30 rounded-lg hover:border-slate-600/50 transition-colors"
                id={`specialty_${idx}`}
              >
                <div className="p-2 bg-slate-900 rounded-md flex items-center justify-center text-[#38bdf8] shrink-0 h-9 w-9">
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#f8fafc] font-press-start font-black text-[9px] sm:text-[10px] tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] md:text-xs text-slate-400 mt-1 leading-relaxed">
                    <Highlight text={item.desc} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
