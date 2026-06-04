/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { FolderOpen, HardDrive, ChevronLeft, ChevronRight } from 'lucide-react';

interface FolderExplorerProps {
  path: string;
  drive?: string;
  itemCount?: number;
  children: ReactNode;
}

export default function FolderExplorer({
  path,
  drive = 'C:',
  itemCount,
  children,
}: FolderExplorerProps) {
  const segments = path.split('/').filter(Boolean);

  return (
    <div className="flex flex-col gap-2 min-h-[240px] -mx-1 sm:-mx-2">
      <div className="flex items-center gap-1 p-1 bg-[#DFDACD] pixel-border rounded-sm">
        <button
          type="button"
          disabled
          className="w-7 h-7 flex items-center justify-center bg-[#F2ECE1] border border-[#A0968C] text-[#6A605B] opacity-50 cursor-default"
          aria-label="Back"
        >
          <ChevronLeft size={14} />
        </button>
        <button
          type="button"
          disabled
          className="w-7 h-7 flex items-center justify-center bg-[#F2ECE1] border border-[#A0968C] text-[#6A605B] opacity-50 cursor-default"
          aria-label="Forward"
        >
          <ChevronRight size={14} />
        </button>
        <div className="flex-1 flex items-center gap-1 px-2 py-1 bg-[#F2ECE1] border border-[#A0968C] font-mono text-[10px] text-[#413833] overflow-x-auto">
          <HardDrive size={12} className="text-[#487A4F] shrink-0" />
          <span className="text-[#6A605B]">{drive}\\</span>
          {segments.map((seg, i) => (
            <span key={i} className="flex items-center gap-1 shrink-0">
              <span className="text-[#A0968C]">›</span>
              <span className={i === segments.length - 1 ? 'font-bold text-[#A25D24]' : ''}>
                {seg}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 gap-2 min-h-0 flex-col sm:flex-row">
        <aside className="hidden sm:flex flex-col w-[88px] shrink-0 bg-[#DFDACD] pixel-border p-2 gap-2">
          <div className="flex flex-col items-center gap-1 p-1.5 bg-[#F2ECE1] border border-[#A0968C]">
            <HardDrive size={20} className="text-[#487A4F]" />
            <span className="text-[8px] font-mono font-bold text-[#413833]">{drive}</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-1.5 hover:bg-[#F2ECE1]/60 border border-transparent hover:border-[#A0968C]">
            <FolderOpen size={20} className="text-[#A25D24]" />
            <span className="text-[8px] font-mono text-[#413833] text-center leading-tight">
              Portfolio
            </span>
          </div>
        </aside>

        <div className="flex-1 min-h-0 bg-[#F2ECE1] pixel-border p-3 sm:p-4 overflow-y-auto">
          {children}
        </div>
      </div>

      <div className="h-6 px-2 flex items-center justify-between bg-[#DFDACD] border border-[#796F63] font-mono text-[9px] text-[#6A605B]">
        <span className="flex items-center gap-1">
          <FolderOpen size={10} className="text-[#A25D24]" />
          {itemCount != null ? `${itemCount} object(s)` : 'RAJIVOS File Manager'}
        </span>
        <span className="text-[#487A4F]">● Ready</span>
      </div>
    </div>
  );
}
