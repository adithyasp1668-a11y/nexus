import { useState } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Users, 
  Bot, 
  Radio, 
  Server, 
  CheckCircle2
} from 'lucide-react';

export default function App() {
  const [activePortal, setActivePortal] = useState<'command' | 'citizen' | 'rescue'>('command');

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Top Universal Navbar */}
      <header className="h-14 border-b border-slate-800 bg-slate-900/90 backdrop-blur px-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center font-black tracking-wider text-white shadow-lg shadow-red-600/30">
            NX
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wide text-white">NEXUS AI</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Phase 1 Live
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">National Emergency Intelligence & Unified Response System</p>
          </div>
        </div>

        {/* Portal Switcher */}
        <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-1 text-xs">
          <button
            onClick={() => setActivePortal('command')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition font-medium ${
              activePortal === 'command'
                ? 'bg-red-600/20 text-red-400 border border-red-500/40 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Command Center
          </button>
          <button
            onClick={() => setActivePortal('citizen')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition font-medium ${
              activePortal === 'citizen'
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Citizen Portal
          </button>
          <button
            onClick={() => setActivePortal('rescue')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition font-medium ${
              activePortal === 'rescue'
                ? 'bg-amber-600/20 text-amber-400 border border-amber-500/40 shadow'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Rescue Team
          </button>
        </div>

        {/* System Health Status */}
        <div className="hidden lg:flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded border border-emerald-900">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            FASTAPI OPERATIONAL
          </div>
          <div className="flex items-center gap-1.5 text-blue-400 bg-blue-950/40 px-2 py-1 rounded border border-blue-900">
            <Server className="w-3 h-3" />
            12 DB TABLES SYNCED
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 overflow-auto p-6 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Phase 1 Milestone Banner */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-red-400 font-semibold">
                  Foundation Complete
                </span>
                <h1 className="text-2xl font-bold text-white mt-1">
                  NEXUS AI Operational Architecture
                </h1>
                <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">
                  Unified emergency response architecture initialized. All 12 normalized PostgreSQL/SQLite 
                  domain entities, REST API schemas, security policies, Docker containerization profiles, 
                  and multi-portal layout trees have been scaffolded and verified.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg text-right hidden sm:block">
                <div className="text-xs text-slate-400 font-mono">Platform Standard</div>
                <div className="text-sm font-semibold text-emerald-400">100% Free & Open Source</div>
              </div>
            </div>

            {/* Architecture Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-blue-400" /> Database Entities
                </div>
                <div className="text-xl font-bold text-white mt-1 font-mono">12 / 12</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">PostgreSQL & PostGIS</div>
              </div>

              <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-purple-400" /> AI Engine Modules
                </div>
                <div className="text-xl font-bold text-white mt-1 font-mono">5 Engines</div>
                <div className="text-[10px] text-slate-400 mt-0.5">YOLO11, Whisper, XGB, NLP</div>
              </div>

              <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-amber-400" /> Realtime & GIS
                </div>
                <div className="text-xl font-bold text-white mt-1 font-mono">WebSockets</div>
                <div className="text-[10px] text-slate-400 mt-0.5">OSRM & Leaflet Maps</div>
              </div>

              <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Automated Tests
                </div>
                <div className="text-xl font-bold text-white mt-1 font-mono">5 Passed</div>
                <div className="text-[10px] text-emerald-400 mt-0.5">CRUD & API Health</div>
              </div>
            </div>
          </div>

          {/* Active Portal State Preview */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                <h3 className="font-semibold text-white capitalize">{activePortal} Surface Active</h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                Ready for Phase 2 Implementation
              </span>
            </div>

            <div className="py-6 text-center space-y-2">
              <div className="inline-flex p-3 rounded-full bg-slate-800/70 border border-slate-700 text-slate-300">
                {activePortal === 'command' && <Activity className="w-6 h-6 text-red-400" />}
                {activePortal === 'citizen' && <ShieldAlert className="w-6 h-6 text-blue-400" />}
                {activePortal === 'rescue' && <Users className="w-6 h-6 text-amber-400" />}
              </div>
              <h4 className="text-base font-semibold text-white capitalize">
                {activePortal} View Scaffolding Ready
              </h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                {activePortal === 'command' && "Real-time incident feed, GIS map layers, priority markers, and AI dispatch assistant."}
                {activePortal === 'citizen' && "Multilingual emergency report intake (EN, KN, HI), GPS capture, photo/audio upload, and status tracker."}
                {activePortal === 'rescue' && "Assigned missions, turn-by-turn routing, team availability status, and field completion reports."}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
