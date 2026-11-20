import React from 'react';
import { ChevronRight, MapPin } from 'lucide-react';

interface RecentIncidentsCardProps {
  onSelectIncident?: (id: string) => void;
  onViewAll?: () => void;
}

export const RecentIncidentsCard: React.FC<RecentIncidentsCardProps> = ({
  onSelectIncident,
  onViewAll
}) => {
  const recentList = [
    {
      id: 'INC-4582',
      priority: 'P0',
      title: 'Major fire near industrial area',
      location: 'Peenya, Bengaluru',
      time: '2 min ago',
      color: 'bg-red-600',
      photo: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?w=150&auto=format&fit=crop&q=60'
    },
    {
      id: 'INC-4581',
      priority: 'P1',
      title: 'Road flooding, vehicles stranded',
      location: 'Marathahalli',
      time: '5 min ago',
      color: 'bg-orange-600',
      photo: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=150&auto=format&fit=crop&q=60'
    },
    {
      id: 'INC-4580',
      priority: 'P2',
      title: 'Building wall collapse (partial)',
      location: 'KR Puram',
      time: '8 min ago',
      color: 'bg-yellow-600',
      photo: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=150&auto=format&fit=crop&q=60'
    },
    {
      id: 'INC-4579',
      priority: 'P1',
      title: 'Multi-vehicle accident',
      location: 'Hosur Road',
      time: '10 min ago',
      color: 'bg-orange-600',
      photo: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=150&auto=format&fit=crop&q=60'
    }
  ];

  return (
    <div className="relative rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-white/10 p-4 shadow-xl flex flex-col h-[380px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <h2 className="text-sm font-bold text-white">Recent Incidents</h2>
        <button
          onClick={onViewAll}
          className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 transition"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Incident Cards List */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pt-2.5">
        {recentList.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectIncident?.(item.id)}
            className="p-2.5 rounded-xl bg-[#181a26]/90 border border-white/5 hover:border-orange-500/40 hover:bg-[#1e2030] transition cursor-pointer flex items-center gap-3"
          >
            {/* Thumbnail */}
            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-zinc-900 border border-white/10 relative">
              <img
                src={item.photo}
                alt={item.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback colored gradient if image link doesn't load offline
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1 mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs font-bold text-zinc-300">#{item.id}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-extrabold text-white ${item.color}`}>
                    {item.priority}
                  </span>
                </div>
                <span className="text-[10px] text-zinc-400">{item.time}</span>
              </div>

              <div className="text-xs font-semibold text-white truncate">
                {item.title}
              </div>

              <div className="text-[11px] text-zinc-400 flex items-center gap-1 truncate mt-0.5">
                <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                <span className="truncate">{item.location}</span>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
