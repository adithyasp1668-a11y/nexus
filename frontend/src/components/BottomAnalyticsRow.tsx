import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';
import { ChevronRight, CheckCircle2, Navigation, AlertCircle, XCircle } from 'lucide-react';

export const BottomAnalyticsRow: React.FC = () => {
  // 1. Donut Data
  const categoryData = [
    { name: 'Fire', value: 18, percentage: '7%', color: '#ef4444' },
    { name: 'Flood', value: 56, percentage: '23%', color: '#a855f7' },
    { name: 'Accident', value: 42, percentage: '17%', color: '#3b82f6' },
    { name: 'Building Damage', value: 29, percentage: '12%', color: '#eab308' },
    { name: 'Other', value: 102, percentage: '41%', color: '#10b981' },
  ];

  // 2. Trend Data (Jan 12 to Jan 18)
  const trendData = [
    { date: 'Jan 12', count: 95 },
    { date: 'Jan 13', count: 125 },
    { date: 'Jan 14', count: 110 },
    { date: 'Jan 15', count: 145 },
    { date: 'Jan 16', count: 135 },
    { date: 'Jan 17', count: 160 },
    { date: 'Jan 18', count: 247 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 px-6 pb-6 shrink-0">
      {/* 1. Incident Categories Donut Chart */}
      <div className="rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-white/10 p-4 shadow-xl flex flex-col h-[230px]">
        <h3 className="text-xs font-bold text-white mb-2">Incident Categories (Today)</h3>

        <div className="flex-1 flex items-center justify-between">
          {/* Chart with Total overlay */}
          <div className="relative w-36 h-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={62}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-lg font-black text-white font-mono leading-none">247</span>
              <span className="text-[10px] text-zinc-400 mt-0.5">Total</span>
            </div>
          </div>

          {/* Legend matching screenshot */}
          <div className="flex-1 space-y-1.5 pl-4 text-[11px]">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                  <span className="text-zinc-300 truncate">{cat.name}</span>
                </div>
                <span className="font-mono text-zinc-400 shrink-0 font-medium ml-2">
                  {cat.value} ({cat.percentage})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Incident Trend Area Chart */}
      <div className="rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-white/10 p-4 shadow-xl flex flex-col h-[230px]">
        <h3 className="text-xs font-bold text-white mb-2">Incident Trend (Last 7 Days)</h3>

        <div className="flex-1 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="trendOrangeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                stroke="#71717a" 
                fontSize={10} 
                tickLine={false}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <YAxis 
                stroke="#71717a" 
                fontSize={10} 
                tickLine={false} 
                domain={[0, 250]}
                ticks={[0, 50, 100, 150, 200, 250]}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <Tooltip 
                contentStyle={{ 
                  background: '#181a26', 
                  borderColor: 'rgba(255,255,255,0.15)',
                  borderRadius: '0.75rem',
                  fontSize: '11px' 
                }}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="#f97316" 
                strokeWidth={2.5} 
                fillOpacity={1} 
                fill="url(#trendOrangeGrad)" 
                dot={{ stroke: '#f97316', strokeWidth: 2, fill: '#ffffff', r: 3.5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Rescue Team Status Progress Bars */}
      <div className="rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-white/10 p-4 shadow-xl flex flex-col h-[230px]">
        <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-3">
          <h3 className="text-xs font-bold text-white">Rescue Team Status</h3>
          <button className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-0.5 transition">
            <span>View Teams</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3 flex-1 flex flex-col justify-center">
          {/* Available */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-zinc-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Available</span>
              </div>
              <span className="font-mono font-bold text-white">16</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '57%' }}></div>
            </div>
          </div>

          {/* On Mission */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-zinc-200">
                <Navigation className="w-3.5 h-3.5 text-sky-400" />
                <span>On Mission</span>
              </div>
              <span className="font-mono font-bold text-white">10</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full bg-sky-500 rounded-full" style={{ width: '35%' }}></div>
            </div>
          </div>

          {/* On Standby */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-zinc-200">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>On Standby</span>
              </div>
              <span className="font-mono font-bold text-white">2</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: '7%' }}></div>
            </div>
          </div>

          {/* Unavailable */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-zinc-200">
                <XCircle className="w-3.5 h-3.5 text-red-400" />
                <span>Unavailable</span>
              </div>
              <span className="font-mono font-bold text-zinc-500">0</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full bg-red-500 rounded-full" style={{ width: '0%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
