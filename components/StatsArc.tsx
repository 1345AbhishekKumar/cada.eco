import React from 'react';
import CountUp from 'react-countup';

const StatsArc: React.FC = () => {
  return (
    <div className="bg-cream pt-20 pb-40 relative flex justify-center overflow-hidden">
      <div className="relative w-[600px] h-[300px]">
        {/* Dashed Arc SVG */}
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 600 300">
           <path 
             d="M50,300 A250,250 0 0,1 550,300" 
             fill="none" 
             stroke="#E5E5E5" 
             strokeWidth="2" 
             strokeDasharray="4,4"
           />
           {/* Animated Progress Arc */}
           <path 
             d="M50,300 A250,250 0 0,1 550,300" 
             fill="none" 
             stroke="#0B4A2A" 
             strokeWidth="3"
             strokeDasharray="0, 1000"
             className="animate-[dash_2s_ease-out_forwards]"
             style={{ '--target-dash': '800' } as React.CSSProperties}
           />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
          <div className="bg-white/50 backdrop-blur px-4 py-1 rounded-full border border-gray-200 text-[10px] tracking-widest uppercase mb-4">
             The Numbers Speak For Themselves
          </div>
          <div className="text-7xl md:text-9xl font-black text-offBlack tracking-tighter">
            <CountUp end={400} duration={2.5} suffix="+" />
          </div>
          <div className="mt-4 text-gray-500 font-medium tracking-wide text-sm">
            Payment Channels (Cleanups)
          </div>
          
          {/* Decorative dots on side */}
          <div className="absolute right-0 bottom-20 flex flex-col gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-offBlack"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
             <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsArc;
