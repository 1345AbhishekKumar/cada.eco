import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Mon', cleaned: 40 },
  { name: 'Tue', cleaned: 30 },
  { name: 'Wed', cleaned: 20 },
  { name: 'Thu', cleaned: 27 },
  { name: 'Fri', cleaned: 18 },
  { name: 'Sat', cleaned: 65 },
  { name: 'Sun', cleaned: 80 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50/50 px-6">
       <div className="max-w-6xl mx-auto">
           <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
               <div>
                 <span className="text-xs font-bold text-deepGreen tracking-widest uppercase mb-2 block">Admin Console</span>
                 <h1 className="text-4xl md:text-5xl font-black text-offBlack tracking-tight">City Overview</h1>
               </div>
               <p className="text-gray-500 font-medium text-sm md:text-right max-w-xs">
                 Real-time metrics for environmental impact, team performance, and volunteer growth.
               </p>
           </header>

           {/* Stats Row */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
               <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:scale-[1.02] transition-transform duration-300">
                   <div className="flex items-start justify-between mb-4">
                      <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Total Waste Collected</div>
                      <div className="p-2 bg-deepGreen/10 rounded-full text-deepGreen">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                      </div>
                   </div>
                   <div className="text-5xl font-black text-deepGreen tracking-tight">1,240 <span className="text-lg text-gray-400 font-medium tracking-normal">tons</span></div>
                   <div className="mt-4 text-xs font-medium text-emerald-600 bg-emerald-50 inline-block px-2 py-1 rounded">
                     +12% from last month
                   </div>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:scale-[1.02] transition-transform duration-300">
                   <div className="flex items-start justify-between mb-4">
                      <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Active Volunteers</div>
                      <div className="p-2 bg-accentBlue/10 rounded-full text-accentBlue">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                      </div>
                   </div>
                   <div className="text-5xl font-black text-accentBlue tracking-tight">856</div>
                   <div className="mt-4 text-xs font-medium text-blue-600 bg-blue-50 inline-block px-2 py-1 rounded">
                     +24 new this week
                   </div>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:scale-[1.02] transition-transform duration-300">
                   <div className="flex items-start justify-between mb-4">
                      <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Cleanups Pending</div>
                      <div className="p-2 bg-accentPink/10 rounded-full text-accentPink">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                   </div>
                   <div className="text-5xl font-black text-accentPink tracking-tight">42</div>
                   <div className="mt-4 text-xs font-medium text-pink-600 bg-pink-50 inline-block px-2 py-1 rounded">
                     High priority: 5
                   </div>
               </div>
           </div>

           {/* Charts Row */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 h-[450px]">
                   <h3 className="font-bold mb-8 text-xl tracking-tight text-offBlack">Weekly Cleanup Activity</h3>
                   <ResponsiveContainer width="100%" height="85%">
                       <BarChart data={data} barSize={40}>
                           <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                           <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                           <Tooltip 
                              cursor={{fill: '#F9FAFB'}} 
                              contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px'}} 
                           />
                           <Bar dataKey="cleaned" radius={[8, 8, 8, 8]}>
                               {data.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={index === 6 ? '#0B5CFF' : '#0B4A2A'} className="transition-all duration-300 hover:opacity-80" />
                               ))}
                           </Bar>
                       </BarChart>
                   </ResponsiveContainer>
               </div>
               
               <div className="bg-gradient-to-br from-deepGreen to-[#052e19] text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col justify-between">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-accentEmerald opacity-20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                   
                   <div className="relative z-10">
                       <h3 className="font-bold mb-2 text-xl tracking-tight">Top Contributor</h3>
                       <p className="text-emerald-200/60 text-xs uppercase tracking-widest mb-8">This Month</p>
                       
                       <div className="flex items-center gap-5">
                           <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-400 to-cyan-300 p-[2px]">
                              <div className="w-full h-full bg-deepGreen rounded-[14px] flex items-center justify-center overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" alt="Profile" className="w-full h-full object-cover" />
                              </div>
                           </div>
                           <div>
                               <div className="font-bold text-2xl tracking-tight">Sarah Jenkins</div>
                               <div className="text-emerald-200 text-sm font-medium">Community Leader</div>
                           </div>
                       </div>
                   </div>

                   <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
                       <div className="flex justify-between items-end">
                           <div>
                              <span className="text-xs text-emerald-200/60 font-bold uppercase tracking-widest block mb-1">Points Earned</span>
                              <span className="font-black text-4xl">4,250</span>
                           </div>
                           <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm">
                             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                           </button>
                       </div>
                   </div>
               </div>
           </div>
       </div>
    </div>
  );
};

export default Dashboard;