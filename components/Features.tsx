import React from 'react';
import { IMAGES } from '../constants';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, color, icon, action }) => (
  <div className="group relative bg-softCharcoal p-1 rounded-3xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-emerald-900/20">
    <div className={`absolute top-5 right-5 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white text-sm font-bold bg-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-colors`}>
        {action || '01'}
    </div>
    <div className="bg-[#1a1a1a] rounded-[22px] h-full p-8 flex flex-col justify-between min-h-[360px] relative overflow-hidden">
      {/* Subtle Glow */}
      <div className={`absolute -top-20 -right-20 w-40 h-40 ${color} opacity-20 blur-[80px] rounded-full group-hover:opacity-30 transition-opacity`}></div>

      <div className="relative z-10">
         <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-1">{title.split(' ')[0]}</h3>
         <h3 className="text-3xl font-black text-gray-500 uppercase tracking-tight mb-5 group-hover:text-gray-400 transition-colors">{title.split(' ').slice(1).join(' ')}</h3>
         <p className="text-gray-400 text-sm leading-relaxed mb-8 border-l-2 border-white/10 pl-4">{description}</p>
      </div>
      
      <div className={`h-48 w-full rounded-2xl overflow-hidden relative ${color} shadow-lg group-hover:scale-[1.02] transition-transform duration-500`}>
        {/* Abstract shape or image */}
        <div className="absolute inset-0 flex items-center justify-center">
             {icon}
        </div>
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
      </div>
    </div>
  </div>
);

const Features: React.FC = () => {
  return (
    <section className="bg-offBlack text-white py-32 relative overflow-hidden">
        {/* Gradient Fade Top */}
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-cream to-transparent pointer-events-none opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black/80 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
                 <div className="inline-block mb-6 px-3 py-1 border border-white/10 rounded-full bg-white/5 backdrop-blur">
                   <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Our Mission</p>
                 </div>
                 <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                    Coordinate Cleanups <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center gap-4 mt-2">
                         <div className="w-12 h-12 rounded-full border-2 border-gray-600 flex items-center justify-center animate-pulse">
                            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                         </div>
                         Everywhere
                    </span>
                 </h2>
                 <p className="mt-8 text-gray-500 text-sm md:text-base max-w-lg mx-auto">
                    A unified platform to track waste, incentivize volunteers, and restore nature.
                 </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-0">
                <FeatureCard 
                  title="EXPAND YOUR IMPACT"
                  description="Plug into our network of 400+ municipalities. Maximize your environmental reach."
                  color="bg-accentBlue"
                  action="01"
                  icon={<div className="w-20 h-20 rounded-xl bg-black/10 backdrop-blur border border-white/20 rotate-12"></div>}
                />
                <FeatureCard 
                  title="REWARD VOLUNTEERS"
                  description="Gamify the cleanup process. Earn points, badges and local rewards for every bag collected."
                  color="bg-[#AEEFF0]"
                  action="02"
                  icon={
                    <svg className="w-24 h-24 text-black/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  }
                />
                <FeatureCard 
                  title="COMPLY WITH REGULATION"
                  description="Automated reporting for NGOs and Cities. We handle the data compliance and impact reports."
                  color="bg-deepGreen"
                  action="03"
                  icon={<img src={IMAGES.FEATURE_1} alt="Compliance" className="w-full h-full object-cover opacity-60 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-500" />}
                />
            </div>

             <div className="mt-40 text-center mb-20">
                 <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
                    Here's what you <br /> need to know
                 </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    {t: "REAL-TIME DATA", c: "bg-accentBlue", d: "Live maps of garbage accumulation"},
                    {t: "CUSTOM ALERTS", c: "bg-accentEmerald", d: "Get notified when hotspots appear"},
                    {t: "TEAM ROUTING", c: "bg-accentPink", d: "Optimize pickup paths automatically"},
                    {t: "IMPACT TRACKING", c: "bg-accentPurple", d: "Visualize tons collected over time"}
                ].map((item, idx) => (
                    <div key={idx} className={`relative p-8 rounded-3xl ${item.c} h-72 flex flex-col justify-end group cursor-pointer overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:shadow-xl`}>
                         <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                         <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"></div>

                        <div className="mb-auto opacity-60 group-hover:opacity-100 transition-opacity transform group-hover:translate-y-2 duration-300">
                             <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl mb-4 border border-white/20"></div>
                        </div>
                        <div className="relative z-10">
                          <h4 className="text-2xl font-black text-white flex items-center gap-2 mb-2 leading-none">
                              {item.t.split(' ')[0]} <br/> {item.t.split(' ')[1]}
                          </h4>
                          <p className="text-[11px] font-medium text-white/80 mt-2 leading-snug max-w-[80%]">
                              {item.d}
                          </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Features;