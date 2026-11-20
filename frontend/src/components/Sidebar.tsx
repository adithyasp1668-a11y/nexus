import React from 'react';
import { 
  Home, 
  Flame, 
  Map, 
  Users, 
  Cpu, 
  Package, 
  BarChart3, 
  Bell, 
  FileText, 
  Settings, 
  PhoneCall, 
  Plus,
  Shield
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenReportModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenReportModal,
}) => {
  const menuItems = [
    { id: 'command', label: 'Command Center', icon: Home },
    { id: 'incidents', label: 'Incidents', icon: Flame },
    { id: 'map', label: 'Live Map', icon: Map },
    { id: 'teams', label: 'Rescue Teams', icon: Users },
    { id: 'ai', label: 'AI Analysis', icon: Cpu },
    { id: 'allocation', label: 'Resource Allocation', icon: Package },
    { id: 'analytics', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'alerts', label: 'Alerts & Notifications', icon: Bell, badge: '3' },
    { id: 'audit', label: 'Audit Logs', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#10121a]/90 backdrop-blur-xl border-r border-white/5 flex flex-col justify-between p-4 shrink-0 h-screen select-none z-30">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 pt-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 p-0.5 shadow-lg shadow-orange-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#161822] rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-orange-500 fill-orange-500/20" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-wider text-white font-sans">NEXUS AI</span>
            </div>
            <p className="text-[10px] text-zinc-400 font-medium">Emergency Management System</p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold shadow-lg shadow-orange-600/25 border border-orange-400/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && !isActive && (
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Emergency Action Cards */}
      <div className="space-y-3 pt-4 border-t border-white/5">
        {/* Hotline 112 Card */}
        <div className="bg-[#181a24]/90 border border-red-500/30 rounded-xl p-3 flex items-center gap-3 shadow-lg shadow-red-950/20">
          <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500 shrink-0">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-red-400 tracking-wider">Emergency Hotline</div>
            <div className="text-xl font-black text-white font-mono leading-none mt-0.5">112</div>
          </div>
        </div>

        {/* Report Emergency Button */}
        <button
          onClick={onOpenReportModal}
          className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs tracking-wide rounded-xl shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Report Emergency</span>
        </button>
      </div>
    </aside>
  );
};
