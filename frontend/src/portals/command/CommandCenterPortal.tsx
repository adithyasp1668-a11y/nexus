import React, { useState } from 'react';
import { 
  AlertOctagon, 
  Search, 
  MapPin, 
  CheckCircle, 
  Truck, 
  Shield
} from 'lucide-react';
import { Incident, RescueTeam, Priority } from '../../types';
import { GisMap } from '../../components/GisMap';

interface CommandCenterPortalProps {
  incidents: Incident[];
  rescueTeams: RescueTeam[];
  selectedIncident: Incident | null;
  onSelectIncident: (inc: Incident) => void;
  onUpdateStatus: (id: number, newStatus: Incident['status']) => void;
  onOverridePriority: (id: number, newPriority: Priority, reason: string) => void;
  onDispatchTeam: (incidentId: number, teamId: number) => void;
}

export const CommandCenterPortal: React.FC<CommandCenterPortalProps> = ({
  incidents,
  rescueTeams,
  selectedIncident,
  onSelectIncident,
  onUpdateStatus,
  onOverridePriority,
  onDispatchTeam,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [overrideReason, setOverrideReason] = useState('');
  const [isChangingPriority, setIsChangingPriority] = useState(false);
  const [newPriorityValue, setNewPriorityValue] = useState<Priority>('P0');

  // Filter incidents
  const filteredIncidents = incidents.filter((inc) => {
    const matchesSearch = 
      inc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.incident_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inc.location?.address && inc.location.address.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || inc.category === selectedCategory;
    const matchesPriority = selectedPriority === 'all' || inc.priority === selectedPriority;
    const matchesStatus = selectedStatus === 'all' || inc.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  // Calculate Metrics
  const totalCount = incidents.length;
  const p0Count = incidents.filter((i) => i.priority === 'P0').length;
  const p1Count = incidents.filter((i) => i.priority === 'P1').length;
  const unverifiedCount = incidents.filter((i) => i.status === 'reported' || i.status === 'verifying').length;
  const availableTeams = rescueTeams.filter((t) => t.availability === 'available').length;

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-[#121214] text-zinc-100">
      {/* Top Operations KPI Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3.5 bg-[#17171a] border-b border-zinc-800 shrink-0">
        <div className="bg-[#1c1c20] p-3 rounded border border-zinc-800">
          <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">Total Emergencies</div>
          <div className="text-2xl font-bold font-mono text-white mt-0.5">{totalCount}</div>
        </div>

        <div className="bg-[#1c1c20] p-3 rounded border border-red-900/60 bg-red-950/20">
          <div className="text-[11px] uppercase tracking-wider text-red-400 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            Critical (P0)
          </div>
          <div className="text-2xl font-bold font-mono text-red-400 mt-0.5">{p0Count}</div>
        </div>

        <div className="bg-[#1c1c20] p-3 rounded border border-orange-900/60 bg-orange-950/20">
          <div className="text-[11px] uppercase tracking-wider text-orange-400 font-semibold">High Priority (P1)</div>
          <div className="text-2xl font-bold font-mono text-orange-400 mt-0.5">{p1Count}</div>
        </div>

        <div className="bg-[#1c1c20] p-3 rounded border border-amber-900/60 bg-amber-950/20">
          <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">Awaiting Verification</div>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-0.5">{unverifiedCount}</div>
        </div>

        <div className="bg-[#1c1c20] p-3 rounded border border-zinc-800">
          <div className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">Available Units</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-0.5">
            {availableTeams} <span className="text-xs text-zinc-500 font-normal">/ {rescueTeams.length}</span>
          </div>
        </div>
      </div>

      {/* Main 3-Column Working Operations Surface */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Live Queue & Search */}
        <div className="w-80 lg:w-96 border-r border-zinc-800 bg-[#17171a] flex flex-col shrink-0">
          {/* Search & Filter Bar */}
          <div className="p-3 border-b border-zinc-800 space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search ticket, address, keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-[#121214] border border-zinc-750 border-zinc-700/80 rounded text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-700/80 rounded px-1.5 py-1 text-[11px] text-zinc-300 focus:outline-none truncate"
              >
                <option value="all">All Types</option>
                <option value="flooded_road">Flooding</option>
                <option value="fire">Fire</option>
                <option value="damaged_building">Structural</option>
                <option value="vehicle_accident">Accident</option>
              </select>

              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-700/80 rounded px-1.5 py-1 text-[11px] text-zinc-300 focus:outline-none truncate"
              >
                <option value="all">All Pri.</option>
                <option value="P0">P0</option>
                <option value="P1">P1</option>
                <option value="P2">P2</option>
                <option value="P3">P3</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-700/80 rounded px-1.5 py-1 text-[11px] text-zinc-300 focus:outline-none truncate"
              >
                <option value="all">All Status</option>
                <option value="reported">Reported</option>
                <option value="verified">Verified</option>
                <option value="dispatched">Dispatched</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>

          {/* Queue List */}
          <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/80">
            {filteredIncidents.length === 0 ? (
              <div className="p-6 text-center text-zinc-500 text-xs">
                No emergency incidents match current filters.
              </div>
            ) : (
              filteredIncidents.map((inc) => {
                const isSelected = selectedIncident?.id === inc.id;
                let badgeBg = 'bg-zinc-800 text-zinc-300 border-zinc-700';
                if (inc.priority === 'P0') badgeBg = 'bg-red-950 text-red-400 border-red-800';
                if (inc.priority === 'P1') badgeBg = 'bg-orange-950 text-orange-400 border-orange-800';
                if (inc.priority === 'P2') badgeBg = 'bg-amber-950 text-amber-400 border-amber-800';

                return (
                  <button
                    key={inc.id}
                    onClick={() => onSelectIncident(inc)}
                    className={`w-full text-left p-3 transition-colors flex items-start gap-3 ${
                      isSelected ? 'bg-[#222227] border-l-4 border-l-red-600' : 'hover:bg-[#1a1a1e]'
                    }`}
                  >
                    <div className={`shrink-0 px-2 py-0.5 rounded font-mono font-bold text-xs border ${badgeBg}`}>
                      {inc.priority}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-mono text-[11px] text-zinc-400 truncate">{inc.incident_number}</span>
                        <span className={`text-[10px] uppercase font-semibold px-1.5 py-0.2 rounded ${
                          inc.status === 'verified' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                          inc.status === 'dispatched' ? 'bg-sky-950 text-sky-400 border border-sky-800' :
                          inc.status === 'resolved' ? 'bg-zinc-800 text-zinc-400' : 'bg-amber-950 text-amber-400 border border-amber-800'
                        }`}>
                          {inc.status}
                        </span>
                      </div>

                      <div className="font-medium text-xs text-zinc-100 truncate mb-1">
                        {inc.title}
                      </div>

                      <div className="text-[11px] text-zinc-400 flex items-center gap-1.5 truncate">
                        <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
                        <span className="truncate">{inc.location?.address || 'Karnataka Area'}</span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Center: Live GIS Map */}
        <div className="flex-1 relative flex flex-col min-w-0 bg-[#141416]">
          <GisMap
            incidents={filteredIncidents}
            selectedIncident={selectedIncident}
            onSelectIncident={onSelectIncident}
            rescueTeams={rescueTeams}
          />
        </div>

        {/* Right Column: Incident Operations Action Panel */}
        <div className="w-80 lg:w-[420px] border-l border-zinc-800 bg-[#17171a] overflow-y-auto p-4 shrink-0 flex flex-col justify-between">
          {selectedIncident ? (
            <div className="space-y-4">
              {/* Incident Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-semibold text-zinc-400">
                    {selectedIncident.incident_number}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 text-xs font-bold font-mono rounded ${
                      selectedIncident.priority === 'P0' ? 'bg-red-700 text-white' :
                      selectedIncident.priority === 'P1' ? 'bg-orange-700 text-white' :
                      selectedIncident.priority === 'P2' ? 'bg-amber-700 text-white' : 'bg-zinc-700 text-white'
                    }`}>
                      {selectedIncident.priority}
                    </span>
                    <span className="text-[11px] uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-semibold border border-zinc-700">
                      {selectedIncident.status}
                    </span>
                  </div>
                </div>

                <h2 className="text-base font-bold text-white leading-snug">
                  {selectedIncident.title}
                </h2>
                <div className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span>{selectedIncident.location?.address || 'Karnataka'}</span>
                </div>
              </div>

              {/* Description & Citizen Report */}
              <div className="bg-[#1c1c20] rounded p-3 border border-zinc-800 text-xs space-y-2">
                <div className="font-semibold text-zinc-300 flex items-center justify-between">
                  <span>DISPATCH LOG</span>
                  <span className="text-[10px] text-zinc-500 font-mono">112 SEOC</span>
                </div>
                <p className="text-zinc-300 leading-relaxed font-sans">
                  {selectedIncident.description || 'No additional caller details recorded.'}
                </p>
                {selectedIncident.location && (
                  <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                    <span>LAT: {selectedIncident.location.latitude.toFixed(4)}°N</span>
                    <span>LNG: {selectedIncident.location.longitude.toFixed(4)}°E</span>
                  </div>
                )}
              </div>

              {/* Assessment Tags */}
              <div className="bg-[#1c1c20] rounded p-3 border border-zinc-800 text-xs space-y-2">
                <div className="font-semibold text-zinc-300 flex items-center justify-between">
                  <span>INCIDENT CLASSIFICATION</span>
                  <span className="text-[10px] text-emerald-400 font-mono font-semibold">OFFICIAL</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-[#141416] p-2 rounded border border-zinc-800">
                    <div className="text-zinc-500">Hazard Type</div>
                    <div className="font-medium text-zinc-200 capitalize mt-0.5">
                      {selectedIncident.category.replace('_', ' ')}
                    </div>
                  </div>
                  <div className="bg-[#141416] p-2 rounded border border-zinc-800">
                    <div className="text-zinc-500">Threat Assessment</div>
                    <div className="font-medium text-red-400 mt-0.5">
                      {selectedIncident.severity_score ? `${selectedIncident.severity_score}/100` : 'Severe'}
                    </div>
                  </div>
                </div>

                {selectedIncident.priority_override_reason && (
                  <div className="p-2 rounded bg-amber-950/40 border border-amber-900/60 text-amber-300 text-[11px]">
                    <span className="font-bold">Officer Priority Note: </span>
                    {selectedIncident.priority_override_reason}
                  </div>
                )}
              </div>

              {/* Priority Override Form Modal/Toggle */}
              {isChangingPriority ? (
                <div className="p-3 bg-[#1c1c20] rounded border border-zinc-700 space-y-2.5 text-xs">
                  <div className="font-semibold text-white">Override Emergency Priority</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['P0', 'P1', 'P2', 'P3'] as Priority[]).map((p) => (
                      <button
                        key={p}
                        onClick={() => setNewPriorityValue(p)}
                        className={`py-1.5 text-center font-bold rounded ${
                          newPriorityValue === p ? 'bg-red-700 text-white' : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Mandatory reason for priority change..."
                    value={overrideReason}
                    onChange={(e) => setOverrideReason(e.target.value)}
                    className="w-full p-2 bg-[#121214] border border-zinc-700 rounded text-zinc-200 placeholder-zinc-500 text-xs"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (overrideReason.trim()) {
                          onOverridePriority(selectedIncident.id, newPriorityValue, overrideReason);
                          setIsChangingPriority(false);
                          setOverrideReason('');
                        }
                      }}
                      className="flex-1 py-1.5 bg-red-700 hover:bg-red-600 text-white font-semibold rounded"
                    >
                      Confirm Change
                    </button>
                    <button
                      onClick={() => setIsChangingPriority(false)}
                      className="px-3 py-1.5 bg-zinc-800 text-zinc-400 hover:text-white rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsChangingPriority(true)}
                  className="w-full py-1.5 px-3 bg-[#1c1c20] hover:bg-[#222227] border border-zinc-800 rounded text-xs text-zinc-300 flex items-center justify-center gap-2 font-medium"
                >
                  <Shield className="w-3.5 h-3.5 text-zinc-400" />
                  Override Priority Level
                </button>
              )}

              {/* Rescue Dispatch Section */}
              <div className="bg-[#1c1c20] rounded p-3 border border-zinc-800 text-xs space-y-2.5">
                <div className="font-semibold text-zinc-300 flex items-center justify-between">
                  <span>DISPATCH RESCUE TEAM</span>
                  <Truck className="w-4 h-4 text-sky-400" />
                </div>

                <div className="space-y-2">
                  {rescueTeams.map((team) => (
                    <div
                      key={team.id}
                      className="p-2.5 rounded bg-[#141416] border border-zinc-800 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-semibold text-white text-[12px]">{team.name}</div>
                        <div className="text-[10px] text-zinc-400">
                          {team.leader_name} | {team.capabilities.join(', ')}
                        </div>
                      </div>
                      <button
                        onClick={() => onDispatchTeam(selectedIncident.id, team.id)}
                        disabled={team.availability !== 'available'}
                        className={`px-3 py-1 rounded text-xs font-semibold ${
                          team.availability === 'available'
                            ? 'bg-sky-700 hover:bg-sky-600 text-white'
                            : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                        }`}
                      >
                        {team.availability === 'available' ? 'Dispatch' : 'Busy'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-500 space-y-3">
              <AlertOctagon className="w-10 h-10 text-zinc-600" />
              <div className="text-sm font-semibold text-zinc-400">No Incident Selected</div>
              <p className="text-xs max-w-xs leading-relaxed">
                Select an emergency case from the queue or click a marker on the map to review details and dispatch units.
              </p>
            </div>
          )}

          {/* Bottom Action Footer */}
          {selectedIncident && (
            <div className="pt-3 border-t border-zinc-800 flex gap-2">
              {selectedIncident.status !== 'verified' && (
                <button
                  onClick={() => onUpdateStatus(selectedIncident.id, 'verified')}
                  className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded text-xs flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  Verify Incident
                </button>
              )}
              {selectedIncident.status !== 'resolved' && (
                <button
                  onClick={() => onUpdateStatus(selectedIncident.id, 'resolved')}
                  className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded text-xs flex items-center justify-center gap-1.5"
                >
                  Resolve Case
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
