/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PERSONAL_BIO } from '../data';
import { Play, Terminal, Download, Star, Code2, ArrowRight } from 'lucide-react';
import { WindowID } from '../types';
import { ambientPlayer } from '../utils/ambientPlayer';
import Highlight from './Highlight';

interface WelcomeViewProps {
  onAction: (id: WindowID) => void;
  onDownloadResume: () => void;
}

export default function WelcomeView({ onAction, onDownloadResume }: WelcomeViewProps) {
  return (
    <div className="space-y-6 p-1 text-[#413833]">
      {/* Immersive operating system greeting branding */}
      <div className="space-y-3.5 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#A25D24] animate-ping"></span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#A25D24] font-bold">
            SYSTEM BOOT SUCCESSFUL v3.5
          </span>
        </div>
      </div>

      {/* Hero Profile Dossier directly from Design HTML */}
      <div className="flex flex-col sm:flex-row gap-5 p-5 bg-white border-2 border-[#A0968C] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative overflow-hidden backdrop-blur-sm">
        {/* Grayscale CRT Avatar frame */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#F2ECE1] pixel-border border border-[#C6BFAE] rounded flex-shrink-0 flex items-center justify-center text-4xl sm:text-5xl grayscale select-none shadow-sm">
          👤
        </div>
        
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-mono font-bold leading-none text-[#413833] tracking-tight uppercase">
            {PERSONAL_BIO.name}
          </h1>
          <p className="text-[#A25D24] font-mono text-xs md:text-sm uppercase tracking-wider mt-1.5 font-bold">
            {PERSONAL_BIO.role}
          </p>
          <p className="text-xs text-[#6A605B] leading-relaxed max-w-md italic mt-3 font-sans font-medium">
            "<Highlight text={PERSONAL_BIO.tagline} />"
          </p>
          
          <div className="flex flex-wrap gap-1.5 pt-3">
            {PERSONAL_BIO.titles.map((title, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded bg-[#F2ECE1] border border-[#C6BFAE] text-[#6A605B] text-[10px] font-mono font-bold shadow-sm"
              >
                ✦ {title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Quick Action Buttons launcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <button
          onClick={() => {
            onAction('about');
            if (!ambientPlayer.getIsPlaying()) {
              ambientPlayer.toggleMute();
            }
          }}
          id="btn_start_journey"
          className="flex items-center justify-center gap-2 px-4 py-3 bg-[#A25D24] text-[#F2ECE1] font-bold hover:brightness-110 active:translate-y-0.5 text-xs font-mono rounded-lg cursor-pointer transition-all shadow-md active:scale-98 select-none border border-[#A25D24]"
        >
          <Play size={14} className="fill-[#F2ECE1] text-[#F2ECE1]" />
          <span>START JOURNEY</span>
        </button>

        <button
          onClick={() => onAction('terminal')}
          id="btn_launch_terminal"
          className="flex items-center justify-center gap-2 px-4 py-3 bg-[#DFDACD] text-[#413833] font-semibold hover:bg-[#C6BFAE] active:translate-y-0.5 text-xs font-mono rounded-lg cursor-pointer border border-[#A0968C] active:scale-98 transition-all select-none"
        >
          <Terminal size={14} className="text-[#A25D24]" />
          <span>OPEN TERMINAL</span>
        </button>

        <button
          onClick={onDownloadResume}
          id="btn_retrieve_resume"
          className="flex items-center justify-center gap-2 px-4 py-3 bg-[#E3DACE] text-[#552711] font-semibold hover:bg-[#D5C8B4] active:translate-y-0.5 text-xs font-mono rounded-lg cursor-pointer border border-[#B94A48]/50 active:scale-98 transition-all select-none"
        >
          <Download size={14} className="text-[#B94A48]" />
          <span>FETCH RESUME</span>
        </button>
      </div>

      {/* Quick metrics foot banner */}
      <div className="border border-dashed border-[#A0968C] rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-[#6A605B] font-mono select-none">
        <Star size={16} className="text-[#C57E24] mt-0.5 shrink-0 fill-[#C57E24]/20" />
        <div className="leading-relaxed">
          <span className="font-bold text-[#413833] block">SYSTEM DIAGNOSTIC CAPABILITY SUMMARY:</span>
          <span>Contains 5 Projects, 3 published preprints, patent file certifications, and standard full-stack components loading dynamically at Port 3000.</span>
        </div>
      </div>
    </div>
  );
}
