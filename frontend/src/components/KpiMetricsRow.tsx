import React from 'react';
import { AlertTriangle, Flame, AlertCircle, Clock, Users } from 'lucide-react';

interface KpiMetricsRowProps {
  totalCount?: number;
  criticalCount?: number;
  highPriorityCount?: number;
  pendingCount?: number;
  teamsCount?: number;
}

export const KpiMetricsRow: React.FC<KpiMetricsRowProps> = ({
  totalCount = 247,
  criticalCount = 18,
  highPriorityCount = 37,
  pendingCount = 42,
  teamsCount = 28,
}) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 px-6 shrink-0">
      {/* 1. Total Incidents */}
      <div className="relative overflow-hidden rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-red-500/30 p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <span className="text-xs text-zinc-300 font-medium">Total Incidents</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2.5 mt-1">
          <span className="text-2xl font-black font-sans text-white">{totalCount}</span>
          <span className="text-[11px] font-bold text-red-400 flex items-center">
            ↑ +12%
          </span>
        </div>

        {/* Mini SVG Sparkline */}
        <div className="mt-2 h-5 w-full">
          <svg className="w-full h-full" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M0 20 Q 25 15, 50 18 T 100 8"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0 20 Q 25 15, 50 18 T 100 8 L 100 25 L 0 25 Z"
              fill="url(#redGrad)"
              opacity="0.25"
            />
            <defs>
              <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* 2. Critical (P0) */}
      <div className="relative overflow-hidden rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-orange-500/40 p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-600/20 border border-orange-500/40 flex items-center justify-center text-orange-500">
              <Flame className="w-4 h-4" />
            </div>
            <span className="text-xs text-zinc-300 font-medium">Critical (P0)</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2.5 mt-1">
          <span className="text-2xl font-black font-sans text-white">{criticalCount}</span>
          <span className="text-[11px] font-bold text-orange-400 flex items-center">
            ↑ +29%
          </span>
        </div>

        {/* Mini SVG Sparkline */}
        <div className="mt-2 h-5 w-full">
          <svg className="w-full h-full" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M0 22 Q 25 20, 50 14 T 100 6"
              fill="none"
              stroke="#f97316"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M0 22 Q 25 20, 50 14 T 100 6 L 100 25 L 0 25 Z"
              fill="url(#orangeGrad)"
              opacity="0.25"
            />
            <defs>
              <linearGradient id="orangeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* 3. High Priority (P1) */}
      <div className="relative overflow-hidden rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-amber-500/30 p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-500">
              <AlertCircle className="w-4 h-4" />
            </div>
            <span className="text-xs text-zinc-300 font-medium">High Priority (P1)</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2.5 mt-1">
          <span className="text-2xl font-black font-sans text-white">{highPriorityCount}</span>
          <span className="text-[11px] font-bold text-amber-400 flex items-center">
            ↑ +15%
          </span>
        </div>

        {/* Mini SVG Sparkline */}
        <div className="mt-2 h-5 w-full">
          <svg className="w-full h-full" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M0 18 Q 30 14, 60 16 T 100 8"
              fill="none"
              stroke="#eab308"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 4. Pending Verification */}
      <div className="relative overflow-hidden rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-cyan-500/30 p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-zinc-300 font-medium">Pending Verification</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2.5 mt-1">
          <span className="text-2xl font-black font-sans text-white">{pendingCount}</span>
          <span className="text-[11px] font-bold text-emerald-400 flex items-center">
            ↓ -8%
          </span>
        </div>

        {/* Mini SVG Sparkline */}
        <div className="mt-2 h-5 w-full">
          <svg className="w-full h-full" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M0 10 Q 30 16, 60 14 T 100 20"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 5. Active Rescue Teams */}
      <div className="relative overflow-hidden rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-emerald-500/30 p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs text-zinc-300 font-medium">Active Rescue Teams</span>
          </div>
        </div>

        <div className="flex items-baseline gap-3 mt-1">
          <span className="text-2xl font-black font-sans text-white">{teamsCount}</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-bold text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Active
          </span>
        </div>

        {/* Mini SVG Sparkline */}
        <div className="mt-2 h-5 w-full">
          <svg className="w-full h-full" viewBox="0 0 100 25" preserveAspectRatio="none">
            <path
              d="M0 15 Q 30 10, 60 12 T 100 9"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
