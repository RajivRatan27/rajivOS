/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Monitor, BookOpen, Coffee, Award, Flower2, Zap, Atom } from 'lucide-react';
import PixelReactLogo from './PixelReactLogo';
import { WindowID } from '../types';

interface PixelWorkspaceProps {
  onOpenWindow: (id: WindowID) => void;
  onCoffeeBoost: () => void;
}

type WorkspaceAction = WindowID | 'coffee';

export default function PixelWorkspace({ onOpenWindow, onCoffeeBoost }: PixelWorkspaceProps) {
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);

  const runWorkspaceAction = (action: WorkspaceAction) => {
    if (action === 'coffee') {
      onCoffeeBoost();
      return;
    }
    onOpenWindow(action);
  };

  const interactiveItems = [
    {
      id: "monitor",
      label: "Retro CRT Monitor",
      status: "RAJIVOS v3.5 Kernels Live (3000ms delay)",
      action: "terminal" as const,
      icon: Monitor,
      position: "left-[50%] -translate-x-[50%] md:left-[35%] bottom-[120px] md:bottom-[130px] w-28 md:w-36 h-24 md:h-30",
      contentClass: "bg-[#DFDACD] border-4 border-[#A0968C] rounded-lg shadow-lg flex flex-col items-center justify-center p-1 relative overflow-hidden",
      details: (
        <div className="w-full h-full bg-[#1b1005] border-2 border-[#6b5a45] rounded relative overflow-hidden flex flex-col justify-between p-1 select-none">
          {/* Neon inner tube flare */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#ffa726]/10 pointer-events-none animate-pulse"></div>
          {/* Scanline overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_4px] pointer-events-none"></div>
          <div className="flex justify-between items-center text-[6px] font-press-start text-[#ffa726]">
            <span>RAJIVOS</span>
            <span className="w-1.5 h-1.5 bg-[#ffa726] rounded-full animate-ping"></span>
          </div>
          <div className="text-[5px] text-[#ffa726] font-mono leading-none flex flex-col space-y-0.5 truncate mt-1">
            <span>&gt;_ sys_active</span>
            <span>&gt;_ LLM_loaded</span>
            <span>&gt;_ port_3000</span>
          </div>
          <div className="w-full bg-[#ffa726]/20 h-1.5 rounded-sm overflow-hidden mt-1">
            <div className="h-full bg-[#ffa726] w-2/3 animate-pulse"></div>
          </div>
        </div>
      )
    },
    {
      id: "coffee",
      label: "Rajiv's Coffee Mug",
      status: "Fuel Level: 92% | Hot Brew (Espresso)",
      action: "coffee" as const,
      icon: Coffee,
      position: "left-[70%] bottom-[120px] md:left-[52%] md:bottom-[130px] w-8 h-8",
      contentClass: "flex items-center justify-center group cursor-pointer",
      details: (
        <div className="relative group flex flex-col items-center justify-center">
          {/* Virtual steam bubbles */}
          <div className="absolute -top-3 flex flex-col space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <span className="w-1 h-3 bg-[#e2e8f0]/40 rounded-full animate-bounce"></span>
          </div>
          <div className="w-5 h-5 bg-[#EF4444] rounded-sm relative border-r-2 border-b-2 border-red-700">
            {/* Handle */}
            <div className="absolute right-[-4px] top-1 w-2 h-3 border-2 border-[#EF4444] rounded-r-md"></div>
            {/* Coffee content liquid inside */}
            <div className="absolute top-0.5 left-0.5 right-0.5 bottom-0.5 bg-[#5c4033] rounded-sm"></div>
          </div>
        </div>
      )
    },
    {
      id: "books",
      label: "Tech Reference Bookshelf",
      status: "Top: 'Clinical LLMs with QLoRA' | Bottom: 'OpenCV Computer Vision' | Read: 16/18 books",
      action: "research" as const,
      icon: BookOpen,
      position: "right-[5%] md:right-[20%] bottom-[130px] md:bottom-[150px] w-24 md:w-36 h-28 md:h-36",
      contentClass: "border-4 border-b-8 border-[#5c442c] rounded bg-[#2e1d11] flex flex-col justify-end p-1 relative shadow-inner",
      details: (
        <div className="w-full h-full flex flex-col justify-between">
          {/* Top Shelf Row */}
          <div className="flex items-end justify-center space-x-1.5 border-b-4 border-[#334155] pb-0.5">
            <div className="w-2.5 h-10 bg-[#38bdf8] border-r border-[#0284c7] transform -rotate-12 hover:rotate-0 transition-transform cursor-help" title="Llama 3 tuning"></div>
            <div className="w-3 h-12 bg-[#22c55e] border-r border-green-700 cursor-help" title="Multimodal Fine-tuning"></div>
            <div className="w-3.5 h-11 bg-[#f59e0b] border-r border-amber-700 cursor-help" title="FastAPI Microservices"></div>
            <div className="w-2.5 h-12 bg-[#ef4444] border-r border-red-700 transform rotate-6 cursor-help" title="PyTorch"></div>
          </div>
          {/* Bottom Shelf Row */}
          <div className="flex items-end justify-start space-x-1 px-1">
            <div className="w-3 h-8 bg-[#8b5cf6] border-r border-indigo-700 cursor-help" title="Knowledge Graphs"></div>
            <div className="w-3 h-8 bg-[#ec4899] border-r border-pink-700 cursor-help" title="Explainable AI"></div>
            <div className="w-2 h-7 bg-[#cbd5e1] border-r border-slate-500 cursor-help" title="SQL Indices"></div>
            <div className="w-4 h-9 bg-[#10b981] border-r border-emerald-700 cursor-help" title="Anomalous BERT"></div>
          </div>
        </div>
      )
    },
    {
      id: "lamp",
      label: "Retro Halogen Desk Lamp",
      status: "Illuminating Code Modules | Standard Amber Glow",
      action: "skills" as const,
      icon: Zap,
      position: "left-[18%] bottom-[120px] md:left-[22%] md:bottom-[130px] w-14 h-24",
      contentClass: "relative flex flex-col items-center justify-end",
      details: (
        <div className="w-full flex flex-col items-center select-none">
          {/* Glowing Bulb Shade */}
          <div className="w-8 h-4 bg-[#f59e0b] rounded-t-full border border-amber-600 relative flex items-center justify-center">
            {/* Soft lamp glow light cone */}
            <div className="absolute top-4 w-16 h-28 bg-gradient-to-b from-[#f59e0b]/20 via-[#f59e0b]/5 to-transparent clip-path-light pointer-events-none transform origin-top scale-x-125 animate-pulse"></div>
          </div>
          {/* Neck stem */}
          <div className="w-1.5 h-14 bg-[#475569] border-r border-slate-700 transform -rotate-12 origin-bottom"></div>
          {/* Heavy Base block */}
          <div className="w-6 h-2 bg-[#1e293b] rounded-sm border border-slate-600"></div>
        </div>
      )
    },
    {
      id: "plant",
      label: "Desktop Desk Bonsai",
      status: "Health: Outstanding (Watered v1.2 updates daily)",
      action: "about" as const,
      icon: Flower2,
      position: "left-[8%] bottom-[120px] md:left-[10%] md:bottom-[130px] w-10 h-14",
      contentClass: "flex flex-col items-center justify-end",
      details: (
        <div className="flex flex-col items-center justify-end select-none">
          {/* Green leaves clump */}
          <div className="flex space-x-[-4px] relative -bottom-1">
            <div className="w-4 h-4 bg-[#22c55e] rounded-full border border-emerald-700 hover:scale-110 transition-transform"></div>
            <div className="w-5 h-5 bg-[#16a34a] rounded-full border border-emerald-800 -mt-1 hover:scale-110 transition-transform"></div>
            <div className="w-3.5 h-3.5 bg-[#4ade80] rounded-full border border-emerald-600 hover:scale-110 transition-transform"></div>
          </div>
          {/* Brown stem branch */}
          <div className="w-1.5 h-3 bg-[#78350f] rounded-t"></div>
          {/* Red/Clay pot container */}
          <div className="w-7 h-5 bg-[#C57E24] rounded-b-md border-t border-[#C57E24] relative flex items-center justify-center">
            <div className="text-[6px] text-[#f8fafc]/40 font-press-start font-bold">PIXEL</div>
          </div>
        </div>
      )
    },
    {
      id: "patent_frame",
      label: "MediScan Patent Award File",
      status: "MediScan System Patent Applied | Official Verification",
      action: "achievements" as const,
      icon: Award,
      position: "left-[15%] top-[10%] w-16 h-20 md:w-20 md:h-24",
      contentClass: "bg-[#1e293b] border-4 border-[#f59e0b]/80 rounded p-1 shadow-lg cursor-help flex flex-col justify-between hover:scale-105 transition-transform",
      details: (
        <div className="w-full h-full bg-[#f8fafc] border border-slate-300 p-1 flex flex-col justify-between relative overflow-hidden">
          {/* Patent Blue Stamp crest */}
          <div className="absolute right-1 bottom-1 w-3.5 h-3.5 rounded-full border-2 border-emerald-600 flex items-center justify-center rotate-12">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
          </div>
          <div className="text-[4px] md:text-[5px] text-[#0f172a] font-bold font-press-start tracking-tighter leading-none">
            PATENT
          </div>
          <div className="w-full border-b border-dashed border-slate-300 my-0.5"></div>
          <div className="flex-1 flex flex-col space-y-0.5 justify-center leading-none text-slate-600 text-[3px] md:text-[4px] font-mono">
            <span>FILED SYSTEM:</span>
            <span className="font-bold text-[#f59e0b]">MEDISCAN</span>
            <span>APPLICANT:</span>
            <span>R_R_PYDI</span>
          </div>
        </div>
      )
    },
    {
      id: "react_frame",
      label: "Pixel React Photo Frame",
      status: "React · TypeScript · Vite: open the skills inventory",
      action: "skills" as const,
      icon: Atom,
      position: "right-[15%] top-[9%] w-20 h-24 md:w-24 md:h-28",
      contentClass: "bg-[#6b3f1f] border-4 border-[#8a5a32] rounded-sm p-1.5 shadow-[3px_4px_0_rgba(65,56,51,0.35)] flex flex-col items-center gap-1 hover:scale-105 hover:-rotate-1 transition-transform",
      details: (
        <>
          {/* Inner mat + pixel art */}
          <div className="w-full flex-1 bg-[#EAE4D9] p-[3px] border border-[#3a1d0f]/60">
            <PixelReactLogo />
          </div>
          {/* Little brass name plate */}
          <div className="px-1 bg-[#d6a64a] border border-[#8a5a32] rounded-[1px] text-[4px] md:text-[5px] font-press-start text-[#3a1d0f] leading-[7px] tracking-tighter">
            REACT.EXE
          </div>
        </>
      )
    }
  ];

  return (
    <div className="absolute inset-0 w-full h-full bg-[#EAE4D9] pixel-grid select-none overflow-hidden flex flex-col justify-between pointer-events-none z-0">
      {/* Dynamic Star Constellations / Tech Grid highlights */}
      <div className="absolute inset-x-0 top-[8%] flex justify-around pointer-events-none opacity-40">
        <span className="text-[8px] font-mono text-[#C57E24] animate-ping">✦</span>
        <span className="text-[12px] font-mono text-[#375e3a] animate-bounce">✦</span>
        <span className="text-[9px] font-mono text-[#f59e0b] animate-pulse">✦</span>
        <span className="text-[14px] font-mono text-[#C57E24] animate-pulse">✦</span>
        <span className="text-[10px] font-mono text-[#A0968C] animate-ping">✦</span>
      </div>

      {/* Retro Wall Accent Lights */}
      <div className="absolute left-[35%] top-[15%] w-48 h-24 bg-gradient-to-b from-[#f59e0b]/10 to-transparent blur-3xl rounded-full pointer-events-none"></div>

      {/* Retro Floor desk surface */}
      <div className="absolute bottom-0 inset-x-0 h-[120px] bg-gradient-to-t from-[#1b0d06] to-[#422213] border-t-8 border-[#615545] shadow-2xl flex justify-center items-center">
        {/* Drawers / Cabinet design lines */}
        <div className="absolute bottom-0 left-[12%] w-[120px] h-[90px] border-r-4 border-l-4 border-[#3a1d0f]/60 bg-[#160a04] flex flex-col justify-around p-1">
          <div className="h-4 border border-dashed border-slate-800 rounded flex items-center justify-center">
            <span className="w-3 h-1 bg-[#422213] rounded"></span>
          </div>
          <div className="h-4 border border-dashed border-slate-800 rounded flex items-center justify-center">
            <span className="w-3 h-1 bg-[#422213] rounded"></span>
          </div>
        </div>
        
        <div className="absolute bottom-0 right-[15%] w-[80px] h-[90px] border-r-4 border-l-4 border-[#3a1d0f]/60 bg-[#160a04] flex flex-col justify-around p-1">
          <div className="h-6 border border-dashed border-slate-900 rounded flex items-center justify-center">
            <span className="w-3 h-1 bg-[#422213] rounded"></span>
          </div>
        </div>
      </div>

      {/* Render interactive environment components */}
      {interactiveItems.map((item) => {
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`${item.label}: ${item.status}`}
            title={`${item.label} - ${item.status}`}
            className={`absolute ${item.position} z-10 pointer-events-auto cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A25D24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE4D9]`}
            onMouseEnter={() => setHoveredElement(item.id)}
            onMouseLeave={() => setHoveredElement(null)}
            onFocus={() => setHoveredElement(item.id)}
            onBlur={() => setHoveredElement(null)}
            onClick={() => runWorkspaceAction(item.action)}
          >
            <div className={`w-full h-full ${item.contentClass}`}>
              {item.details}
            </div>
          </button>
        );
      })}

      {/* Top Banner styled widget */}
      <div className="absolute top-[80px] left-[50%] -translate-x-[50%] z-0 max-w-lg w-full px-4 text-center select-none pointer-events-none">
        <div className="bg-[#F2ECE1]/90 border border-[#A0968C] rounded-lg px-4 py-2 backdrop-blur-sm shadow-md">
          <div className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A25D24] animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-widest font-mono text-[#A0968C] font-semibold">
              THIS SYSTEM BELONGS TO
            </span>
          </div>
          <h2 className="text-sm font-press-start text-[#413833] mt-1.5 tracking-tight font-black">
            RAJIV RATAN PYDI
          </h2>
        </div>
      </div>

      {/* Floating Status bar UI showing tooltip labels */}
      <div className="absolute bottom-[60px] left-[50%] -translate-x-[50%] z-20 max-w-md w-[90%] pointer-events-none">
        <div className="h-10 border border-[#A0968C] rounded bg-[#F2ECE1] backdrop-blur shadow-md flex items-center justify-between px-4 transition-all duration-300">
          {hoveredElement ? (
            (() => {
              const matchedItem = interactiveItems.find(x => x.id === hoveredElement);
              return (
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    {matchedItem && <matchedItem.icon size={14} className="text-[#A25D24]" />}
                    <span className="font-bold text-[#413833]">{matchedItem?.label}</span>
                  </div>
                  <span className="text-[10px] md:text-xs font-mono text-[#6A605B] text-right truncate max-w-[60%]">
                    {matchedItem?.status}
                  </span>
                </div>
              );
            })()
          ) : (
            <div className="text-[10px] font-mono text-[#6A605B] flex items-center justify-center gap-1.5 w-full">
              <span>🖰 Click workspace items (monitor, plant, bookshelf) to inspect.</span>
            </div>
          )}
        </div>
      </div>

      {/* Subtle bottom clip-path mask shape styling */}
      <style>{`
        .clip-path-light {
          clip-path: polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%);
        }
      `}</style>
    </div>
  );
}
