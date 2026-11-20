import React, { useEffect, useState } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Truck, 
  Clock, 
  Radio, 
  MapPin
} from 'lucide-react';

interface NavbarProps {
  activePortal: 'command' | 'citizen' | 'rescue';
  setActivePortal: (portal: 'command' | 'citizen' | 'rescue') => void;
  activeIncidentsCount: number;
  criticalCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePortal,
  setActivePortal,
  activeIncidentsCount,
  criticalCount
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) +
        ' IST'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 border-b border-zinc-800 bg-[#141416] px-5 flex items-center justify-between z-40 select-none">
      {/* Brand & Agency Identifier */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-[#b91c1c] flex items-center justify-center font-bold tracking-wider text-white text-sm">
            NX
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wide text-zinc-100">NEXUS CAD</span>
              <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                Official Response
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 flex items-center gap-1.5 font-normal">
              <MapPin className="w-3 h-3 text-red-500" /> State Emergency Operations Center (SEOC Karnataka)
            </p>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="hidden xl:flex items-center gap-3 pl-4 border-l border-zinc-800 text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
            <Radio className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-zinc-400">System:</span>
            <span className="font-mono font-medium text-emerald-400">NORMAL</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono">
            <span className="text-zinc-400">Active Incidents:</span>
            <span className="font-bold text-white">{activeIncidentsCount}</span>
          </div>
          {criticalCount > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-950/80 border border-red-800 text-red-200 font-mono">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span className="font-semibold">{criticalCount} CRITICAL (P0)</span>
            </div>
          )}
        </div>
      </div>

      {/* Role / Portal Navigation */}
      <nav className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1 text-xs">
        <button
          onClick={() => setActivePortal('command')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded font-medium transition ${
            activePortal === 'command'
              ? 'bg-[#b91c1c] text-white'
              : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Command Center</span>
        </button>

        <button
          onClick={() => setActivePortal('citizen')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded font-medium transition ${
            activePortal === 'citizen'
              ? 'bg-[#2563eb] text-white'
              : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Citizen Portal</span>
        </button>

        <button
          onClick={() => setActivePortal('rescue')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded font-medium transition ${
            activePortal === 'rescue'
              ? 'bg-[#d97706] text-white'
              : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Rescue Units</span>
        </button>
      </nav>

      {/* Clock & Duty Officer */}
      <div className="hidden md:flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
          <span>{timeStr || '19:30:00 IST'}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-7 h-7 rounded bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-zinc-300">
            OP
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-[11px] font-semibold text-zinc-200">Insp. R. Patil</div>
            <div className="text-[10px] text-zinc-400">Duty Dispatcher</div>
          </div>
        </div>
      </div>
    </header>
  );
};
