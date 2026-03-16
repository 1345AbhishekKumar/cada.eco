import React, { useState } from 'react';

const Report: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center px-6 bg-cream">
        <div className="text-center max-w-lg animate-[fade-in-up_0.5s_ease-out]">
          <div className="w-24 h-24 bg-deepGreen rounded-full flex items-center justify-center mx-auto mb-8 text-white shadow-2xl shadow-deepGreen/30">
             <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-4xl font-black mb-4 text-offBlack tracking-tight">Report Submitted!</h2>
          <p className="text-gray-600 mb-10 text-lg">Thank you for helping keep our environment clean. Our AI is analyzing your report and routing a team.</p>
          <button onClick={() => setSubmitted(false)} className="px-8 py-3 rounded-full bg-white border border-gray-200 font-bold text-deepGreen shadow-sm hover:shadow-md transition-all hover:scale-105">Submit another</button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-20 min-h-screen max-w-4xl mx-auto px-6">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-deepGreen tracking-widest uppercase mb-3 block">Citizen Action</span>
        <h1 className="text-5xl md:text-6xl font-black mb-4 text-offBlack tracking-tighter">Report a Hotspot</h1>
        <p className="text-gray-500 text-lg">Upload a photo and let our AI categorize the waste.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
         <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden group">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-deepGreen/5 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Evidence Photo</label>
            <div className="border-3 border-dashed border-gray-100 rounded-3xl h-64 flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-deepGreen/30 transition-all cursor-pointer group-hover:shadow-inner">
               <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-white group-hover:scale-110 transition-all">
                  <svg className="w-8 h-8 text-gray-400 group-hover:text-deepGreen" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
               </div>
               <span className="text-sm font-medium">Click to upload or drag image</span>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100">
                 <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Location Type</label>
                 <div className="relative">
                   <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-deepGreen/20 focus:border-deepGreen font-medium appearance-none text-gray-700">
                       <option>Public Park</option>
                       <option>Street / Sidewalk</option>
                       <option>River / Beach</option>
                       <option>Private Property</option>
                   </select>
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                   </div>
                 </div>
             </div>
             <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100">
                 <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Estimated Severity</label>
                 <div className="relative">
                   <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-deepGreen/20 focus:border-deepGreen font-medium appearance-none text-gray-700">
                       <option>Low (Litter)</option>
                       <option>Medium (Dumpster Overflow)</option>
                       <option>High (Hazardous/Large Scale)</option>
                   </select>
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                   </div>
                 </div>
             </div>
         </div>

         <div className="bg-white p-8 rounded-[32px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100">
             <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Description</label>
             <textarea className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-deepGreen/20 focus:border-deepGreen font-medium h-32 resize-none text-gray-700" placeholder="Describe the waste details..."></textarea>
         </div>

         <button type="submit" className="w-full py-5 bg-deepGreen text-white rounded-full font-black tracking-widest hover:bg-emerald-900 transition-all hover:shadow-2xl hover:-translate-y-1 shadow-deepGreen/30 text-sm">
             SUBMIT REPORT
         </button>
      </form>
    </div>
  );
};

export default Report;