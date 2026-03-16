import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 flex flex-col items-center justify-center text-center overflow-hidden bg-cream">
      {/* Decorative Floating Elements */}
      <div className="absolute top-40 left-[10%] w-12 h-12 text-deepGreen/20 animate-float pointer-events-none">
        <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L9 9l-7 3 7 3 3 7 3-7 7-3-7-3z" /></svg>
      </div>
      <div className="absolute top-60 right-[15%] w-8 h-8 text-accentEmerald/30 animate-float-delayed pointer-events-none">
        <svg fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>
      </div>

      {/* Pre-label */}
      <div className="relative z-10 mb-6 group">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-deepGreen/10 bg-white/60 backdrop-blur-sm shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-white">
          <span className="text-[10px] font-black tracking-[0.2em] text-deepGreen uppercase">
            DETECT ⦿ CLEAN ⦿ RESTORE
          </span>
        </div>
      </div>

      {/* Main Headline */}
      <h1 className="relative z-10 max-w-6xl px-4 text-5xl md:text-7xl lg:text-9xl font-black text-offBlack tracking-tighter leading-[0.85] mb-6">
        MAKE OUR COUNTRY <br />
        <span className="inline-flex items-center gap-2 md:gap-6 align-middle">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-deepGreen to-emerald-600">CLEAN</span>
          <span className="w-8 h-8 md:w-20 md:h-20 rounded-full border-[3px] md:border-[6px] border-offBlack flex items-center justify-center animate-spin-slow bg-cream">
             <span className="block w-2 h-2 md:w-5 md:h-5 bg-deepGreen rounded-full relative">
                <span className="absolute inset-0 bg-deepGreen animate-ping opacity-75 rounded-full"></span>
             </span>
          </span>
        </span>
        <br />
        <span className="relative inline-block">
          GARBAGE-FREE
          {/* Underline decoration */}
          <svg className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-3 md:h-6 text-accentEmerald opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
             <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        </span>
      </h1>

      {/* Subcopy */}
      <p className="relative z-10 mt-8 max-w-xl px-6 text-sm md:text-lg text-gray-600 font-medium leading-relaxed">
        AI-powered detection, volunteer coordination, and municipal routing to restore clean public spaces. Join the movement today.
      </p>

      {/* Semicircle Graphic & CTA */}
      <div className="relative w-full mt-20 md:mt-32 flex justify-center perspective-1000">
        {/* The SVG Semicircle */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] md:w-[90%] h-[300px] md:h-[600px] overflow-hidden pointer-events-none transition-transform duration-700 ease-out hover:scale-105 origin-bottom">
           <svg viewBox="0 0 1000 500" preserveAspectRatio="none" className="w-full h-full drop-shadow-2xl">
             <defs>
               <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                 <stop offset="0%" style={{stopColor:'#0B4A2A', stopOpacity:1}} />
                 <stop offset="100%" style={{stopColor:'#106b3d', stopOpacity:1}} />
               </linearGradient>
             </defs>
             <path d="M0,500 A500,500 0 0,1 1000,500 L0,500 Z" fill="url(#greenGrad)" />
           </svg>
        </div>
        
        {/* Floating Tag */}
        <div className="absolute top-8 md:top-16 left-1/2 -translate-x-1/2 glass-panel text-white border-white/30 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg animate-float">
          <span className="text-deepGreen">Grow With Us</span>
        </div>

        {/* Primary CTA */}
        <Link 
          to="/report"
          className="relative z-20 mt-12 md:mt-24 group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-deepGreen rounded-full blur opacity-40 group-hover:opacity-75 transition duration-200"></div>
          <button className="relative flex items-center gap-3 px-10 py-5 bg-white text-deepGreen rounded-full text-xs md:text-sm font-black tracking-widest transition-transform transform group-hover:-translate-y-1 shadow-2xl">
            START A CLEANUP
            <div className="bg-deepGreen text-white rounded-full p-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </div>
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;