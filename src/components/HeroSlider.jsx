import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function HeroSlider() {
  const { slides } = useApp();

  if (!slides || slides.length === 0) {
    return (
      <div className="relative w-full h-[400px] flex items-center justify-center bg-slate-900/50 border border-slate-900 text-white rounded-none">
        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">No Active Slide Banners Available</p>
      </div>
    );
  }

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    if (!isPaused) {
      startTimer();
    } else {
      stopTimer();
    }
    return () => stopTimer();
  }, [isPaused, currentSlide]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleIndicatorClick = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section 
      className="relative w-full h-[calc(100vh-64px)] overflow-hidden group bg-slate-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 h-full w-full transition-all duration-1000 ease-in-out ${
              isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <Link to={slide.link} className="block w-full h-full cursor-pointer">
              <img
                src={slide.image}
                alt={slide.titleGlow || 'Slide Banner'}
                className="w-full h-full object-cover select-none"
              />
            </Link>
          </div>
        );
      })}

      {/* Prev / Next controls */}
      <button
        onClick={handlePrev}
        className="absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-none border border-slate-700 bg-white/70 hover:bg-cyan-400 hover:text-white text-slate-800 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 focus:outline-none z-20 shadow-md backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-none border border-slate-700 bg-white/70 hover:bg-cyan-400 hover:text-white text-slate-800 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 focus:outline-none z-20 shadow-md backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators/Dots */}
      <div className="absolute bottom-16 right-6 sm:bottom-20 sm:right-16 flex items-center gap-2.5 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleIndicatorClick(idx)}
            className={`h-2 transition-all duration-300 ${
              idx === currentSlide 
                ? 'w-7 bg-cyan-400 shadow-md shadow-cyan-500/50 rounded-none' 
                : 'w-2 bg-white/40 hover:bg-white rounded-none'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}
