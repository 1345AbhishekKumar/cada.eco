import React from 'react';
import { MOCK_HOTSPOTS } from '../constants';

const MapPage: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen flex flex-col h-screen">
      <div className="px-6 mb-4 flex justify-between items-end">
         <div>
             <h1 className="text-3xl font-black">Live Hotspot Map</h1>
             <p className="text-gray-500 text-sm">Real-time tracking of garbage accumulation.</p>
         </div>
         <div className="flex gap-2">
             <span className="flex items-center gap-1 text-xs font-bold"><span className="w-2 h-2 rounded-full bg-red-500"></span> High</span>
             <span className="flex items-center gap-1 text-xs font-bold"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Med</span>
         </div>
      </div>
      
      {/* Map Placeholder Container */}
      <div className="flex-1 bg-gray-200 relative overflow-hidden">
          {/* Simulated Map Background */}
          <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover opacity-10 grayscale"></div>
          
          {/* Mock Pins */}
          {MOCK_HOTSPOTS.map((spot) => (
              <div 
                key={spot.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ top: `${50 + (spot.lat - 34.05) * 1000}%`, left: `${50 + (spot.lng + 118.24) * 1000}%` }} // Extremely rough positioning logic for demo
              >
                  <div className={`w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-[10px]
                    ${spot.severity === 'high' ? 'bg-red-500 animate-pulse' : spot.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}
                  `}>
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white p-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-xs">
                      <img src={spot.imageUrl} className="w-full h-24 object-cover rounded mb-2" alt="evidence" />
                      <strong className="block text-offBlack">{spot.type}</strong>
                      <p className="text-gray-500">{spot.description}</p>
                  </div>
              </div>
          ))}

          {/* Dummy center pin for "You are here" */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow ring-4 ring-blue-500/20"></div>
          </div>
      </div>
    </div>
  );
};

export default MapPage;
