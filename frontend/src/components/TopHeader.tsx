import React, { useEffect, useState } from 'react';
import { Bell, ChevronDown, User } from 'lucide-react';

export const TopHeader: React.FC = () => {
  const [timeStr, setTimeStr] = useState('14:32:18');
  const [dateStr, setDateStr] = useState('Jan 18, 2025');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false }));
      setDateStr(now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 px-6 flex items-center justify-between select-none shrink-0">
      {/* Title */}
      <div className="flex items-center">
        <div className="w-1.5 h-8 bg-orange-500 rounded-full mr-3.5 shadow-sm shadow-orange-500"></div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            Emergency Command Center
          </h1>
          <p className="text-[11px] text-zinc-400">
            Real-time National Emergency Management & Response
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4 text-xs">
        {/* Live Status Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-semibold shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Live</span>
        </div>

        {/* Date and Time */}
        <div className="flex items-center gap-3 text-zinc-300 font-mono bg-[#141620]/80 border border-white/5 px-3.5 py-1.5 rounded-xl">
          <span>{dateStr}</span>
          <span className="text-zinc-600">|</span>
          <span className="text-white font-semibold">{timeStr}</span>
        </div>

        {/* Notification Bell */}
        <button className="relative w-9 h-9 rounded-xl bg-[#141620]/80 border border-white/5 flex items-center justify-center text-zinc-300 hover:text-white transition">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white font-bold text-[9px] flex items-center justify-center border border-[#141620]">
            3
          </span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 pl-2 py-1 pr-3 rounded-xl bg-[#141620]/80 border border-white/5 cursor-pointer hover:bg-white/5 transition">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-xs">
            <User className="w-4 h-4" />
          </div>
          <span className="font-semibold text-zinc-200">Operator</span>
          <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
        </div>
      </div>
    </header>
  );
};
