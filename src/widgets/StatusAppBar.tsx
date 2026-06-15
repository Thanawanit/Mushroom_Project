import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

export default function StatusAppBar() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setTime(`${hrs}:${mins}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-between items-center px-4 py-2 bg-white border-b border-neutral-100 text-xs text-neutral-500 font-sans tracking-tight rounded-t-3xl select-none relative" id="status-bar">
      {/* Time */}
      <span className="font-semibold text-neutral-800">{time}</span>
      
      {/* Notch indicator or brand */}
      <div className="w-16 h-4 bg-neutral-900 rounded-b-xl absolute left-1/2 -translate-x-1/2 top-0 flex justify-center items-center">
        <div className="w-2 h-2 rounded-full bg-neutral-850"></div>
      </div>

      {/* System Icons */}
      <div className="flex items-center gap-1.5">
        <Signal className="w-3.5 h-3.5 fill-none text-neutral-500" />
        <span className="text-[9px] font-bold tracking-widest mr-0.5 text-neutral-600">5G</span>
        <Wifi className="w-3.5 h-3.5 fill-none text-neutral-500" />
        <Battery className="w-4 h-4 fill-neutral-550 stroke-none rotate-90 text-neutral-500" />
      </div>
    </div>
  );
}
