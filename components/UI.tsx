import React from 'react';

/**
 * DARK THEME UI COMPONENTS — TAF 2026
 * Projector-optimized for dark background.
 * Minimum readable size: text-sm (14px).
 */

export const GlitchHeader: React.FC<{ text: string; subtext?: string; className?: string }> = ({ text, subtext, className = "" }) => (
  <div className={`relative group ${className}`}>
    <h1 className="text-5xl md:text-8xl font-bold font-sans uppercase tracking-tighter relative z-10 text-white">
      {text}
    </h1>
    <h1 className="text-5xl md:text-8xl font-bold font-sans uppercase tracking-tighter absolute top-0 left-0 text-primary opacity-0 group-hover:opacity-40 animate-glitch-2 select-none z-0">
      {text}
    </h1>
    {subtext && (
      <div className="mt-3 flex items-center space-x-3">
        <div className="h-[2px] w-10 bg-primary" />
        <p className="text-lg md:text-xl font-mono text-slate-400 uppercase tracking-widest font-semibold">{subtext}</p>
      </div>
    )}
  </div>
);

export const Card: React.FC<{ children: React.ReactNode; className?: string; border?: boolean }> = ({ children, className = "", border = true }) => (
  <div className={`relative bg-white/5 shadow-lg rounded-2xl p-8 overflow-hidden border border-white/10 backdrop-blur-sm ${className}`}>
    {border && (
      <>
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/20 rounded-tl-sm" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/20 rounded-tr-sm" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/20 rounded-bl-sm" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/20 rounded-br-sm" />
      </>
    )}
    {children}
  </div>
);

export const GridBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <div className="absolute inset-0" style={{
      backgroundImage: 'linear-gradient(rgba(37,99,235,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.03) 1px, transparent 1px)',
      backgroundSize: '40px 40px'
    }} />
    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/3 h-full w-full opacity-20" />
  </div>
);

export const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span className="inline-block px-3 py-1 border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm uppercase tracking-wider font-mono mb-2 rounded">
    {children}
  </span>
);

/** Slide header bar */
export const SlideHeader: React.FC<{ tag?: string; slideNum?: number; total?: number }> = ({ tag, slideNum, total }) => (
  <div className="flex justify-between items-center mb-6 text-sm font-mono text-slate-500">
    {tag && <Tag>{tag}</Tag>}
    {slideNum !== undefined && total !== undefined && (
      <span className="text-base font-bold">{String(slideNum).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
    )}
  </div>
);

/** Browser-style screenshot frame */
export const ScreenFrame: React.FC<{ children: React.ReactNode; title?: string; className?: string }> = ({ children, title, className = "" }) => (
  <div className={`bg-slate-800/80 rounded-xl p-2 shadow-2xl border border-slate-700/50 ${className}`}>
    <div className="flex items-center gap-2 mb-2 px-2 pt-1">
      <div className="w-3 h-3 rounded-full bg-red-500/60" />
      <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
      <div className="w-3 h-3 rounded-full bg-green-500/60" />
      {title && <span className="text-xs text-slate-500 font-mono ml-2">{title}</span>}
    </div>
    {children}
  </div>
);
