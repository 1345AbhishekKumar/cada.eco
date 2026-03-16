import React from 'react';
import { IMAGES } from '../constants';

const Partners: React.FC = () => {
  return (
    <section id="partners" className="bg-cream py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
         <div className="inline-block px-4 py-1 border border-offBlack rounded-full text-[10px] uppercase tracking-widest mb-8">
            Who We Partner With
         </div>
         
         <h2 className="text-4xl md:text-5xl font-black text-offBlack mb-12 uppercase">
            Our Partners ☺ <br />
            The Best in Content
         </h2>

         <div className="relative">
            {/* Central Image Card */}
            <div className="relative z-10 max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl h-[400px]">
                <img 
                    src={IMAGES.PARTNER_CITY} 
                    alt="Partner City" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                     <button className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest hover:scale-110 transition-transform">
                         <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                            ▶
                         </span>
                         Play Video
                     </button>
                </div>
            </div>

            {/* Logos positioned around - Using text for simplicity as SVG logos are complex to hardcode */}
            <div className="hidden md:block absolute top-1/2 left-0 -translate-y-1/2 w-full">
                <div className="flex justify-between items-center px-4 font-black text-2xl text-offBlack/80">
                    <span>tinder</span>
                    <span>EA</span>
                    <span>RIOT</span>
                    <span className="opacity-0">HIDDEN</span>
                    <span className="opacity-0">HIDDEN</span>
                    <span>Garena</span>
                    <span>ACTIVISION</span>
                </div>
            </div>
         </div>
      </div>

      <div className="mt-32 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-6">Ready to Grow?</p>
          <h2 className="text-5xl md:text-7xl font-black text-offBlack mb-10 leading-tight">
             WE'RE READY <br />
             TO GO
          </h2>
          <button className="px-8 py-3 bg-offBlack text-white rounded-full text-xs font-bold tracking-widest hover:bg-gray-800">
             GET STARTED
          </button>
      </div>
    </section>
  );
};

export default Partners;
