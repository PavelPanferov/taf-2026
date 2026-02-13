import React, { useState, useEffect, useCallback } from 'react';
import { GridBackground } from './components/UI';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { ALL_SLIDES } from './components/Slides';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (isTransitioning || idx === currentSlide || idx < 0 || idx >= ALL_SLIDES.length) return;
    setDirection(idx > currentSlide ? 1 : -1);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(idx);
      setTimeout(() => setIsTransitioning(false), 300);
    }, 300);
  }, [currentSlide, isTransitioning]);

  const handleNext = useCallback(() => goTo(currentSlide + 1), [currentSlide, goTo]);
  const handlePrev = useCallback(() => goTo(currentSlide - 1), [currentSlide, goTo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); handleNext(); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); handlePrev(); }
      if (e.key === 'f') {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      }
      if (e.key === 'Home') { e.preventDefault(); goTo(0); }
      if (e.key === 'End') { e.preventDefault(); goTo(ALL_SLIDES.length - 1); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, goTo]);

  const CurrentSlideComponent = ALL_SLIDES[currentSlide];

  return (
    <div className="relative w-screen h-screen bg-[#0a0f1a] text-white overflow-hidden selection:bg-primary selection:text-white">
      <GridBackground />

      <main className={`relative z-10 w-full h-full transition-opacity duration-300 ${isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}`}>
        <div className="absolute inset-2 md:inset-6 border border-slate-800/80 bg-slate-900/40 backdrop-blur-md shadow-2xl overflow-hidden rounded-2xl ring-1 ring-white/5">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-slate-700 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-slate-700 rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-slate-700 rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-slate-700 rounded-br-lg" />
          <CurrentSlideComponent isActive={!isTransitioning} />
        </div>
      </main>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 w-full z-20 p-4 md:p-6 flex justify-between items-end pointer-events-none">
        <div className="flex gap-2 pointer-events-auto bg-slate-900/80 p-2.5 rounded-full border border-slate-700/50 shadow-sm backdrop-blur-sm">
          {ALL_SLIDES.map((_, idx) => (
            <button key={idx} onClick={() => goTo(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-10 bg-primary shadow-sm shadow-primary/30' : 'w-2.5 bg-slate-600 hover:bg-slate-500'}`} />
          ))}
        </div>
        <div className="flex gap-4 pointer-events-auto">
          <button onClick={handlePrev} disabled={currentSlide === 0}
            className="p-3.5 bg-slate-900/80 border border-slate-700/50 hover:border-primary hover:text-primary text-slate-400 disabled:opacity-30 shadow-md rounded-full transition-all backdrop-blur-sm">
            <ChevronLeft size={24} />
          </button>
          <button onClick={handleNext} disabled={currentSlide === ALL_SLIDES.length - 1}
            className="p-3.5 bg-slate-900/80 border border-slate-700/50 hover:border-primary hover:text-primary text-slate-400 disabled:opacity-30 shadow-md rounded-full transition-all backdrop-blur-sm">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Top Bar */}
      <div className="fixed top-0 left-0 w-full z-20 p-4 flex justify-between items-center text-sm font-mono text-slate-500 font-bold pointer-events-none">
        <div className="bg-slate-900/60 px-4 py-1.5 rounded-full border border-slate-700/50 backdrop-blur-sm">TMF_2026</div>
        <div className="flex items-center gap-2 bg-slate-900/60 px-4 py-1.5 rounded-full border border-slate-700/50 backdrop-blur-sm">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          LIVE
        </div>
      </div>
    </div>
  );
}
