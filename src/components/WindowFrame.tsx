/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Minimize2, X, Move } from 'lucide-react';
import { WindowID } from '../types';

interface WindowFrameProps {
  id: WindowID;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  initialX: number;
  initialY: number;
  initialWidth: number;
  initialHeight: number;
  isActive: boolean;
  onFocus: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onMaximize: () => void;
  children: React.ReactNode;
}

export default function WindowFrame({
  id,
  title,
  icon,
  isOpen,
  isMinimized,
  isMaximized,
  zIndex,
  initialX,
  initialY,
  initialWidth,
  initialHeight,
  isActive,
  onFocus,
  onMinimize,
  onClose,
  onMaximize,
  children
}: WindowFrameProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0 });
  const resizeStartRef = useRef({ width: 0, height: 0, x: 0, y: 0 });

  // Size constraints
  const minWidth = 320;
  const minHeight = 240;

  // Detect responsive screen constraints
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      if (mobile) {
        setPosition({ x: 0, y: 0 });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keep each window anchored to the OS model instead of randomizing placement.
  useEffect(() => {
    if (isMobile) return;
    setPosition({ x: initialX, y: initialY });
    setSize({ width: initialWidth, height: initialHeight });
  }, [id, initialX, initialY, initialWidth, initialHeight, isMobile]);

  // Custom Drag Handlers on Titlebar
  const handleDragDown = (e: React.MouseEvent) => {
    if (isMaximized || isMobile) return;
    onFocus();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
    e.preventDefault();
  };

  const handleDragMove = (e: MouseEvent) => {
    if (!isDragging) return;
    // Keep the title bar reachable: never above the top edge, and always
    // leave at least 120px of the window on screen horizontally / above the taskbar.
    const KEEP_VISIBLE = 120;
    const TITLEBAR = 48;
    const TASKBAR = 64;
    // Positions are relative to the desktop area, which may not start at the top of the page.
    const areaTop = (windowRef.current?.offsetParent as HTMLElement | null)?.getBoundingClientRect().top ?? 0;
    const x = e.clientX - dragStartRef.current.x;
    const y = e.clientY - dragStartRef.current.y;
    setPosition({
      x: Math.min(Math.max(x, KEEP_VISIBLE - size.width), window.innerWidth - KEEP_VISIBLE),
      y: Math.min(Math.max(y, 0), window.innerHeight - areaTop - TASKBAR - TITLEBAR)
    });
  };

  const handleDragUp = () => {
    setIsDragging(false);
  };

  // Custom Resize Handlers (Bottom Right Corner)
  const handleResizeDown = (e: React.MouseEvent) => {
    if (isMaximized || isMobile) return;
    onFocus();
    setIsResizing(true);
    resizeStartRef.current = {
      width: size.width,
      height: size.height,
      x: e.clientX,
      y: e.clientY
    };
    e.preventDefault();
    e.stopPropagation();
  };

  const handleResizeMove = (e: MouseEvent) => {
    if (!isResizing) return;
    const deltaX = e.clientX - resizeStartRef.current.x;
    const deltaY = e.clientY - resizeStartRef.current.y;
    
    setSize({
      width: Math.max(minWidth, resizeStartRef.current.width + deltaX),
      height: Math.max(minHeight, resizeStartRef.current.height + deltaY)
    });
  };

  const handleResizeUp = () => {
    setIsResizing(false);
  };

  // Register Global Mouse Listeners for drag/resize to prevent slide out anomalies
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragUp);
    }
    if (isResizing) {
      window.addEventListener('mousemove', handleResizeMove);
      window.addEventListener('mouseup', handleResizeUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragUp);
      window.removeEventListener('mousemove', handleResizeMove);
      window.removeEventListener('mouseup', handleResizeUp);
    };
  }, [isDragging, isResizing, position, size]);

  const handleHeaderDoubleClick = () => {
    if (isMobile) return;
    onMaximize();
  };

  // Mobile Bottom Sheet styling vs Desktop draggable Window styling
  const mobileSheetStyles = {
    position: 'fixed' as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: '82vh',
    zIndex: zIndex + 20,
    borderTopLeftRadius: '16px',
    borderTopRightRadius: '16px',
  };

  const desktopWindowStyles = {
    position: 'absolute' as const,
    left: isMaximized ? 0 : `${position.x}px`,
    top: isMaximized ? 0 : `${position.y}px`,
    width: isMaximized ? '100%' : `${size.width}px`,
    height: isMaximized ? 'calc(100vh - 48px)' : `${size.height}px`,
    zIndex,
  };

  const computedStyles = isMobile ? mobileSheetStyles : desktopWindowStyles;

  if (!isOpen || isMinimized) return null;

  return (
    <motion.div
      ref={windowRef}
      role="dialog"
      aria-label={title}
      data-window-id={id}
      initial={isMobile ? { y: '100%' } : { scale: 0.95, opacity: 0 }}
      animate={isMobile ? { y: 0 } : { scale: 1, opacity: 1 }}
      exit={isMobile ? { y: '100%' } : { scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={computedStyles}
      onMouseDown={onFocus}
      className={`flex flex-col bg-[#F5EFEB] pixel-border ${
        isActive ? 'shadow-[0_8px_32px_rgba(92,77,60,0.25)] !border-[#796F63]' : 'shadow-xl'
      } rounded-md overflow-hidden select-none select-text`}
    >
      {/* Window TitleBar */}
      <div
        onMouseDown={handleDragDown}
        onDoubleClick={handleHeaderDoubleClick}
        className={`h-10 px-3 md:px-4 cursor-move flex items-center justify-between select-none font-mono window-header ${
          isActive 
            ? 'border-b-2 border-[#796F63] text-[#413833]' 
            : 'border-b-2 border-[#A0968C]/40 opacity-80 text-[#6A605B]'
        }`}
      >
        <div className="flex items-center gap-2 max-w-[60%]">
          <span className="text-sm shrink-0">{icon}</span>
          <span className={`text-xs md:text-sm font-bold truncate ${isActive ? 'text-[#413833]' : 'text-[#6A605B]'}`}>
            {title}
          </span>
        </div>

        {/* Header Drag Handle Visual Decorator */}
        {!isMobile && (
          <div className="hidden lg:flex items-center gap-1 opacity-25 hover:opacity-100 transition-opacity">
            <Move size={12} className="text-[#6A605B]" />
            <span className="text-[10px] text-[#A0968C] font-sans tracking-wide">DRAGGABLE WINDOW</span>
          </div>
        )}

        {/* Window Controllers (Maximize, Close) */}
        <div className="flex items-center gap-1.5 shrink-0" onMouseDown={e => e.stopPropagation()}>
          {!isMobile && (
            <button
              type="button"
              onClick={onMinimize}
              title="Minimize window"
              aria-label="Minimize window"
              className="w-5 md:w-6 h-5 md:h-6 rounded bg-[#DFDACD] hover:bg-[#C6BFAE] hover:text-[#A25D24] flex items-center justify-center text-[#413833] transition-colors cursor-pointer border border-[#C6BFAE] active:translate-y-0.5"
            >
              <Minimize2 size={12} />
            </button>
          )}

          {!isMobile && (
            <button
              type="button"
              onClick={onMaximize}
              title={isMaximized ? 'Restore window' : 'Maximize window'}
              aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
              className="w-5 md:w-6 h-5 md:h-6 rounded bg-[#DFDACD] hover:bg-[#C6BFAE] hover:text-[#A25D24] flex items-center justify-center text-[#413833] transition-colors cursor-pointer border border-[#C6BFAE] active:translate-y-0.5"
            >
              {isMaximized ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            </button>
          )}

          <button
            onClick={onClose}
            title="Close"
            className="w-5 md:w-6 h-5 md:h-6 rounded bg-orange-100 hover:bg-orange-500 hover:text-white flex items-center justify-center text-orange-850 border border-orange-200 transition-colors cursor-pointer active:translate-y-0.5"
          >
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Slide Bar (Decorative only) */}
      {isMobile && (
        <div className="w-12 h-1.5 bg-[#475569] rounded-full mx-auto mt-2 mb-1 opacity-50"></div>
      )}

      {/* Window Body Container */}
      <div className={`flex-1 overflow-y-auto ${
        id === 'terminal' 
          ? 'bg-[#1b1005] text-[#ffa726] selection:bg-[#ffa726]/30 selection:text-[#ffa726]' 
          : 'bg-[#F2ECE1] text-[#413833] selection:bg-[#DFDACD]/80 selection:text-[#413833] retro-document-window'
      } relative`}>
        <div className="p-4 md:p-6 h-full select-text">
          {children}
        </div>
      </div>

      {/* Resize Handle Handle bar (Bottom Right) */}
      {!isMaximized && !isMobile && (
        <div
          onMouseDown={handleResizeDown}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-20 flex items-end justify-end p-0.5"
          title="Resize window"
        >
          {/* Miniature slanted tactile lines representation */}
          <div className="w-2.5 h-2.5 border-r-2 border-b-2 border-slate-500 transform rotate-45 mr-0.5 mb-0.5 select-none pointer-events-none opacity-40"></div>
        </div>
      )}
    </motion.div>
  );
}
