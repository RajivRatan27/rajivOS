/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Github, ExternalLink, Terminal, ChevronDown, ChevronUp, FileCode } from 'lucide-react';

export default function ProjectsView() {
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>("mediscan");

  const toggleExpand = (id: string) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  const getDossierInfo = (id: string) => {
    switch (id) {
      case 'mediscan':
        return {
          architecture: "OCR preprocessing -> Image Segmentation (Explainable Gradients) -> Graph DB Knowledge retrieval",
          perfMetric: "Image segment inference < 240ms with 94.2% OCR confidence levels.",
          useCase: "Emergency clinicians reading dense/damaged prescription packaging instantly with explanation overlays."
        };
      case 'multimodalllama':
        return {
          architecture: "Viper Vision embeddings projection -> LLaMA 3 8B text generator -> QLoRA PEFT checkpointing",
          perfMetric: "Model weight footprint compressed to 4.3GB under INT4 precision parameters.",
          useCase: "Resource-restricted embedded edge hardware conducting visual classification dialogues offline."
        };
      case 'sentinelai':
        return {
          architecture: "Syslog raw streaming -> BERT tokenizer -> Sequential LSTM regression decoder scoring",
          perfMetric: "98.4% detection accuracy on synthetic high-throughput registry streams.",
          useCase: "DevOps telemetry monitors flag critical login attempts and port-scanning traces under 10ms."
        };
      case 'airesumebuilder':
        return {
          architecture: "React editing buffer -> State serialization -> PDF rendering pipeline with server schemas",
          perfMetric: "Resume generation and styling compile under 800ms locally.",
          useCase: "Job seekers creating highly compliant ATS corporate resume layouts automatically."
        };
      case 'soccertracker':
        return {
          architecture: "FHD Video stream decoding -> YOLOv8 bounding boxes -> StrongSORT association matrices",
          perfMetric: "High-accuracy tracking scores at 35 FPS raw PyTorch inference outputs.",
          useCase: "Clubs seeking detailed tactical heatmaps and athlete speed measurements without manual tags."
        };
      default:
        return {
          architecture: "Standard Full-Stack server proxy layouts",
          perfMetric: "Average response buffers compiled under 150ms.",
          useCase: "General Web clients seeking reactive state controls."
        };
    }
  };

  return (
    <div className="space-y-4 p-1">
      <div className="flex items-center gap-2 text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
        <Terminal size={14} className="text-[#38bdf8]" />
        <span>EXPLORER: SELECT AN SYSTEM EXECUTABLE FILE (.EXE)</span>
      </div>

      <div className="space-y-4">
        {PROJECTS.map((proj) => {
          const isExpanded = expandedProjectId === proj.id;
          const dossier = getDossierInfo(proj.id);

          return (
            <div
              key={proj.id}
              className={`border-2 rounded-xl transition-all overflow-hidden bg-slate-900/60 ${
                isExpanded 
                  ? 'border-[#38bdf8]/80 shadow-[0_4px_20px_rgba(56,189,248,0.15)] bg-slate-900/90' 
                  : 'border-slate-800 hover:border-slate-700/80 shadow-md'
              }`}
            >
              {/* Card Header clickable bar */}
              <div
                onClick={() => toggleExpand(proj.id)}
                className="p-4 md:p-5 flex items-center justify-between gap-3 cursor-pointer select-none"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-lg shrink-0 ${isExpanded ? 'bg-[#38bdf8]/10 text-[#38bdf8]' : 'bg-slate-805/80 text-slate-400'}`}>
                    <FileCode size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-white group-hover:text-white text-sm md:text-base font-mono truncate">
                        {proj.title}
                      </span>
                      {proj.status && (
                        <span className="text-[9px] font-press-start font-bold uppercase tracking-tight px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-[#f59e0b] animate-pulse">
                          {proj.status}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs mt-1 truncate max-w-lg">
                      {proj.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-slate-400">
                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </div>

              {/* Expandable details dossier */}
              {isExpanded && (
                <div className="px-4 md:px-5 pb-5 border-t border-slate-800 pt-4 space-y-4 font-sans text-xs md:text-sm">
                  {/* Technology Tags */}
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">BUILT WITH:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-[#1e293b] border border-[#334155]/60 text-slate-300 text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Technical Deep Dive dossier block */}
                  <div className="bg-[#111827] border border-slate-800 rounded-lg p-3.5 space-y-2.5 font-mono text-[11px] md:text-xs">
                    <div className="text-[#38bdf8] font-bold border-b border-slate-800/80 pb-1 flex items-center justify-between">
                      <span>DATA SHEET DOSSIER</span>
                      <span className="text-[9px] bg-[#38bdf8]/10 px-1 rounded">SECURE_REF: {proj.id.toUpperCase()}_v1</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <span className="text-slate-500 block">SYSTEM_ARCHITECTURE:</span>
                        <span className="text-slate-300 mt-0.5 block leading-relaxed">{dossier.architecture}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">LATENCY_PERFORMANCE:</span>
                        <span className="text-slate-300 mt-0.5 block leading-relaxed text-[#22c55e] font-semibold">{dossier.perfMetric}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">CORE_RECRUITER_USECASE:</span>
                        <span className="text-slate-300 mt-0.5 block leading-relaxed">{dossier.useCase}</span>
                      </div>
                    </div>
                  </div>

                  {/* Code action links redirect */}
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={proj.githubUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-[#cbd5e1] hover:text-white rounded-md border border-slate-700 transition-colors text-xs font-mono cursor-pointer"
                    >
                      <Github size={13} />
                      <span>Code Repository</span>
                    </a>
                    <button
                      onClick={() => alert(`Launching emulator demo for ${proj.title}... Connect terminal to verify port.`)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#10b981]/15 hover:bg-[#10b981]/25 text-[#10b981] hover:text-emerald-400 rounded-md border border-[#10b981]/25 transition-colors text-xs font-mono cursor-pointer"
                    >
                      <ExternalLink size={13} />
                      <span>Launch Emulator</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
