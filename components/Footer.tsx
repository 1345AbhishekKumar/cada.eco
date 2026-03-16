import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111] text-white py-16 text-xs">
       <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between mb-16">
               <div className="mb-8 md:mb-0">
                   <h2 className="text-3xl font-black mb-6">CODA</h2>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-gray-400">
                   <div className="flex flex-col gap-3">
                       <strong className="text-white uppercase tracking-widest mb-2">Products</strong>
                       <a href="#" className="hover:text-white">Codapay</a>
                       <a href="#" className="hover:text-white">Coda Links</a>
                       <a href="#" className="hover:text-white">Coda Custom</a>
                   </div>
                   <div className="flex flex-col gap-3">
                       <strong className="text-white uppercase tracking-widest mb-2">Services</strong>
                       <a href="#" className="hover:text-white">Marketing</a>
                       <a href="#" className="hover:text-white">Expansion</a>
                   </div>
                   <div className="flex flex-col gap-3">
                       <strong className="text-white uppercase tracking-widest mb-2">Resources</strong>
                       <a href="#" className="hover:text-white">Blog</a>
                       <a href="#" className="hover:text-white">Docs</a>
                   </div>
                   <div className="flex flex-col gap-3">
                       <strong className="text-white uppercase tracking-widest mb-2">Company</strong>
                       <a href="#" className="hover:text-white">About</a>
                       <a href="#" className="hover:text-white">Careers</a>
                       <a href="#" className="hover:text-white">Contact</a>
                   </div>
               </div>
           </div>
           
           <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between text-gray-500">
               <div className="flex gap-6 mb-4 md:mb-0">
                   <a href="#">Terms & Conditions</a>
                   <a href="#">Privacy Policy</a>
               </div>
               <div>
                   © 2024 Coda Payments Pte. Ltd.
               </div>
           </div>
       </div>
    </footer>
  );
};

export default Footer;
