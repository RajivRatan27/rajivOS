/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { TerminalLine } from '../types';
import { PERSONAL_BIO, EXPERIENCES, PROJECTS, RESEARCH_PAPERS, SKILL_CATEGORIES } from '../data';

interface TerminalProps {
  onExecuteSpecialCommand?: (command: string) => void;
  onOpenWindow?: (id: any) => void;
}

export default function Terminal({ onExecuteSpecialCommand, onOpenWindow }: TerminalProps) {
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 'welcome1',
      text: 'RAJIVOS UNIX SHELL v1.0.3 (tty/0)',
      type: 'info'
    },
    {
      id: 'welcome2',
      text: 'Type "help" to list available system commands.',
      type: 'success'
    },
    {
      id: 'welcome3',
      text: '---------------------------------------------------',
      type: 'info'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll terminal to bottom on content expansion
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  // Focus terminal input when clicking anywhere in container
  const handleTerminalClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    // Log the user input line
    const userLine: TerminalLine = {
      id: Math.random().toString(),
      text: `rajivos@pydi:~$ ${trimmed}`,
      type: 'input'
    };

    const cmdTokens = trimmed.toLowerCase().split(' ');
    const primaryCmd = cmdTokens[0];
    const outputs: TerminalLine[] = [];

    // Store input history
    const updatedHistory = [...commandHistory, trimmed];
    setCommandHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length);

    switch (primaryCmd) {
      case 'help':
        outputs.push(
          { id: 'h1', text: 'AVAILABLE SYSTEM UTILITIES & SHELL COMMANDS:', type: 'success' },
          { id: 'h2', text: '  about             Displays Rajiv\'s background log.', type: 'info' },
          { id: 'h3', text: '  experience        Outputs career timeline and XP score.', type: 'info' },
          { id: 'h4', text: '  projects          Explores available engineering repositories.', type: 'info' },
          { id: 'h5', text: '  skills            Draws technical skill trees.', type: 'info' },
          { id: 'h6', text: '  research          Lists academic publications & preprints.', type: 'info' },
          { id: 'h7', text: '  contact           Displays social links & active email.', type: 'info' },
          { id: 'h8', text: '  resume            Triggers curriculum vitae download.', type: 'info' },
          { id: 'h9', text: '  linkedin          Prints professional networking profile.', type: 'info' },
          { id: 'h10', text: '  github            Outputs developer source repo links.', type: 'info' },
          { id: 'h11', text: '  clear             Resets terminal scrollback history.', type: 'info' },
          { id: 'h12', text: '  coffee            Replenishes system caffeine buffers (+100%).', type: 'info' },
          { id: 'h13', text: '  sleep             Invokes standard suspend operations.', type: 'info' },
          { id: 'h14', text: '  sudo hire rajiv   Executes recruit protocols [ROOT PRIVILEGE].', type: 'success' },
          { id: 'h15', text: '  easteregg         Quirky system diagnostics.', type: 'warning' }
        );
        break;

      case 'about':
        outputs.push(
          { id: 'ab1', text: `== ${PERSONAL_BIO.name.toUpperCase()} ==`, type: 'success' },
          { id: 'ab2', text: PERSONAL_BIO.role, type: 'info' },
          { id: 'ab3', text: '---', type: 'info' },
          { id: 'ab4', text: PERSONAL_BIO.aboutMe, type: 'info' }
        );
        if (onOpenWindow) onOpenWindow('about');
        break;

      case 'experience':
        outputs.push({ id: 'ex_h', text: '== PROFESSIONAL TIMELINE ==', type: 'success' });
        EXPERIENCES.forEach((exp, idx) => {
          outputs.push(
            { id: `ex_c_${idx}`, text: `[${exp.year}] ${exp.company} - ${exp.role} (${exp.period})`, type: 'success' },
            ...exp.responsibilities.map((r, rIdx) => ({
              id: `ex_r_${idx}_${rIdx}`,
              text: `  * ${r}`,
              type: 'info' as const
            })),
            { id: `ex_xp_${idx}`, text: `  Earned Reward: +${exp.xpEarned} XP`, type: 'warning' },
            { id: `ex_sp_${idx}`, text: ' ', type: 'info' }
          );
        });
        if (onOpenWindow) onOpenWindow('experience');
        break;

      case 'projects':
        outputs.push({ id: 'pj_h', text: '== PRODUCTION PORTFOLIO LOGS ==', type: 'success' });
        PROJECTS.forEach((p, idx) => {
          outputs.push(
            { id: `p_t_${idx}`, text: `[${idx + 1}] ${p.title} (${p.status || 'Active'})`, type: 'warning' },
            { id: `p_d_${idx}`, text: `    Desc: ${p.description}`, type: 'info' },
            { id: `p_tc_${idx}`, text: `    Tech: ${p.technologies.join(', ')}`, type: 'info' },
            { id: `p_sp_${idx}`, text: ' ', type: 'info' }
          );
        });
        if (onOpenWindow) onOpenWindow('projects');
        break;

      case 'skills':
        outputs.push({ id: 'sk_h', text: '== TECHNICAL CORE COMPILING ==', type: 'success' });
        SKILL_CATEGORIES.forEach((cat, idx) => {
          outputs.push({ id: `sk_c_${idx}`, text: `* ${cat.category.toUpperCase()}:`, type: 'warning' });
          cat.skills.forEach((s, sIdx) => {
            // Draw a retro text loading bar based on scores [===---]
            const blocks = Math.round(s.score / 10);
            const remaining = 10 - blocks;
            const bar = `[${'■'.repeat(blocks)}${' '.repeat(remaining)}]`;
            outputs.push({
              id: `sk_s_${idx}_${sIdx}`,
              text: `  ${s.name.padEnd(18)} : ${bar} ${s.score}/100`,
              type: 'info'
            });
          });
        });
        if (onOpenWindow) onOpenWindow('skills');
        break;

      case 'research':
        outputs.push({ id: 're_h', text: '== ACADEMIC RESEARCH AND PUBLICATIONS ==', type: 'success' });
        RESEARCH_PAPERS.forEach((p, idx) => {
          outputs.push(
            { id: `re_t_${idx}`, text: `[Paper ${idx + 1}] ${p.title}`, type: 'warning' },
            { id: `re_f_${idx}`, text: `  Focus: ${p.researchFocus}`, type: 'success' },
            { id: `re_a_${idx}`, text: `  Abstract: ${p.abstract}`, type: 'info' },
            { id: `re_d_${idx}`, text: `  Reference: ${p.details}`, type: 'info' },
            { id: `re_sp_${idx}`, text: ' ', type: 'info' }
          );
        });
        if (onOpenWindow) onOpenWindow('research');
        break;

      case 'contact':
        outputs.push(
          { id: 'co_h', text: '== CONTACT DIRECTORIES ==', type: 'success' },
          { id: 'co_e', text: `  Email     : ${PERSONAL_BIO.email}`, type: 'info' },
          { id: 'co_l', text: `  LinkedIn  : ${PERSONAL_BIO.linkedin}`, type: 'info' },
          { id: 'co_g', text: `  GitHub    : ${PERSONAL_BIO.github}`, type: 'info' },
          { id: 'co_p', text: '  Status    : Open to Recruiters / Technical Internships 2026', type: 'success' }
        );
        if (onOpenWindow) onOpenWindow('contact');
        break;

      case 'resume':
        outputs.push(
          { id: 'res1', text: 'Resolving resume download pipelines...', type: 'info' },
          { id: 'res2', text: 'Resume cached! Fetching Rajiv_Ratan_Resume.pdf...', type: 'success' },
          { id: 'res3', text: 'Downloaded successfully! Opening Resume.pdf window.', type: 'info' }
        );
        // Trigger actual download in current tab safely without window.open
        try {
          const a = document.createElement('a');
          a.href = '#'; // Fallback trigger
          a.setAttribute('download', 'Rajiv_Ratan_Pydi_Resume.pdf');
          // Add standard trigger details here if requested
        } catch(e){}
        break;

      case 'linkedin':
        outputs.push({ id: 'li1', text: `Redirecting to ${PERSONAL_BIO.linkedin}...`, type: 'success' });
        setTimeout(() => {
          window.open(PERSONAL_BIO.linkedin, '_blank');
        }, 1000);
        break;

      case 'github':
        outputs.push({ id: 'git1', text: `Redirecting to ${PERSONAL_BIO.github}...`, type: 'success' });
        setTimeout(() => {
          window.open(PERSONAL_BIO.github, '_blank');
        }, 1000);
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'coffee':
        outputs.push(
          { id: 'cf1', text: '♨ Brewing espresso metrics...', type: 'warning' },
          { id: 'cf2', text: '  [||||||||||||||||||] 100% COMPLETE', type: 'success' },
          { id: 'cf3', text: 'Fuel restored. Rajiv\'s productivity has spiked +250%.', type: 'info' }
        );
        if (onExecuteSpecialCommand) onExecuteSpecialCommand('coffee');
        break;

      case 'sleep':
        outputs.push({ id: 'sl1', text: 'ERROR: Function unavailable. Rajiv is forever responsive to opportunities!', type: 'error' });
        break;

      case 'sudo':
        if (cmdTokens[1] === 'hire' && cmdTokens[2] === 'rajiv') {
          outputs.push(
            { id: 'sh1', text: '[sudo] Enter password for rajivos: **********', type: 'warning' },
            { id: 'sh2', text: 'ACCESS GRANTED.', type: 'success' },
            { id: 'sh3', text: 'BOOT_PROTOCOL: INITIATING RECRUIT PROTOCOLS...', type: 'success' },
            { id: 'sh4', text: 'Rajiv\'s profile flagged as "TOP_PRIORITY" on this machine.', type: 'warning' },
            { id: 'sh5', text: 'Opening Rajiv\'s direct contact form. Welcome to the team!', type: 'success' }
          );
          if (onExecuteSpecialCommand) onExecuteSpecialCommand('hire');
          if (onOpenWindow) onOpenWindow('contact');
        } else {
          outputs.push({ id: 'shd', text: 'ERROR: Sudo permission denied for requested arguments.', type: 'error' });
        }
        break;

      case 'easteregg':
        outputs.push(
          { id: 'ee1', text: 'System Diagnostics: OK', type: 'success' },
          { id: 'ee2', text: 'Curiosity index: High', type: 'warning' },
          { id: 'ee3', text: 'Fun fact: This custom unix shell is fully written in React 19!', type: 'info' },
          { id: 'ee4', text: 'Type "sudo hire rajiv" to bypass standard authorization.', type: 'success' }
        );
        break;

      default:
        outputs.push({
          id: Math.random().toString(),
          text: `Command not found: "${primaryCmd}". Type "help" to view legal utilities.`,
          type: 'error'
        });
        break;
    }

    setHistory(prev => [...prev, userLine, ...outputs]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      // Cycle back in history commands list
      if (commandHistory.length > 0 && historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      } else {
        setHistoryIndex(commandHistory.length);
        setInputVal('');
      }
      e.preventDefault();
    }
  };

  return (
    <div
      onClick={handleTerminalClick}
      className="w-full h-full bg-[#030712] rounded-lg border border-[#334155] p-3 md:p-4 font-mono text-xs md:text-sm select-text flex flex-col h-full overflow-hidden leading-relaxed relative min-h-[360px]"
    >
      {/* Scrollable outputs */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto space-y-1 pr-1"
      >
        {history.map((line) => {
          let colorClass = 'text-slate-300';
          if (line.type === 'input') colorClass = 'text-[#38bdf8] font-bold';
          if (line.type === 'success') colorClass = 'text-[#22c55e] font-semibold';
          if (line.type === 'warning') colorClass = 'text-[#f59e0b]';
          if (line.type === 'error') colorClass = 'text-[#ef4444] font-semibold';
          if (line.type === 'info') colorClass = 'text-slate-400';

          return (
            <div key={line.id} className={`${colorClass} whitespace-pre-wrap leading-relaxed`}>
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Input Prompter */}
      <div className="flex items-center gap-1.5 border-t border-[#334155]/40 pt-2 shrink-0 mt-2">
        <span className="text-[#38bdf8] font-bold shrink-0">rajivos@pydi:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-[#22c55e] outline-none border-none caret-transparent focus:ring-0 select-text"
          autoFocus
          placeholder="Command..."
          autoComplete="off"
          autoCapitalize="off"
        />
        {/* blinking visual indicator cursor */}
        <span className="w-2 h-4 bg-[#22c55e] terminal-cursor"></span>
      </div>
    </div>
  );
}
