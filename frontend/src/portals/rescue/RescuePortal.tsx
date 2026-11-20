import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  CheckCircle, 
  Radio
} from 'lucide-react';
import { Incident, RescueTeam } from '../../types';

interface RescuePortalProps {
  teams: RescueTeam[];
  incidents: Incident[];
  onUpdateTeamStatus: (teamId: number, status: RescueTeam['availability']) => void;
  onCompleteMission: (incidentId: number, reportNotes: string) => void;
}

export const RescuePortal: React.FC<RescuePortalProps> = ({
  teams,
  incidents,
  onUpdateTeamStatus,
  onCompleteMission,
}) => {
  const [selectedTeamId, setSelectedTeamId] = useState<number>(teams[0]?.id || 1);
  const [completionNotes, setCompletionNotes] = useState('');
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  const activeTeam = teams.find((t) => t.id === selectedTeamId) || teams[0];
  const assignedIncident = incidents.find(
    (i) => i.id === activeTeam?.current_assignment_id || i.status === 'dispatched'
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#121214] text-zinc-100 p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-4xl space-y-5">
        {/* Unit Identity & Status Banner */}
        <div className="bg-[#17171a] border border-zinc-800 rounded p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#242429] border border-zinc-700 flex items-center justify-center text-zinc-200">
              <Truck className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-sky-400 font-bold">{activeTeam?.team_code}</span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                  Karnataka SDRF
                </span>
              </div>
              <h1 className="text-base font-bold text-white mt-0.5">{activeTeam?.name}</h1>
              <p className="text-xs text-zinc-400">
                Team Leader: <b className="text-zinc-200">{activeTeam?.leader_name}</b> | Phone: {activeTeam?.contact_phone}
              </p>
            </div>
          </div>

          {/* Unit Team Switcher */}
          <div className="flex items-center gap-2">
            <select
              value={selectedTeamId}
              onChange={(e) => setSelectedTeamId(Number(e.target.value))}
              className="bg-[#121214] border border-zinc-700 rounded px-3 py-1.5 text-xs text-zinc-300 focus:outline-none"
            >
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.availability.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Operational Status Selector */}
        <div className="bg-[#17171a] border border-zinc-800 rounded p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Radio className="w-4 h-4 text-emerald-500" />
            <span>Unit Field Status:</span>
          </div>

          <div className="flex items-center gap-1.5">
            {(['available', 'assigned', 'on_scene', 'off_duty'] as RescueTeam['availability'][]).map((status) => (
              <button
                key={status}
                onClick={() => onUpdateTeamStatus(activeTeam.id, status)}
                className={`px-3 py-1 rounded text-xs font-medium capitalize transition ${
                  activeTeam.availability === status
                    ? status === 'available'
                      ? 'bg-emerald-700 text-white'
                      : status === 'on_scene'
                      ? 'bg-purple-700 text-white'
                      : status === 'assigned'
                      ? 'bg-sky-700 text-white'
                      : 'bg-zinc-700 text-white'
                    : 'bg-[#121214] text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Active Mission Details */}
        {assignedIncident ? (
          <div className="bg-[#17171a] border border-zinc-800 rounded p-5 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-red-700 text-white text-xs font-bold font-mono">
                    {assignedIncident.priority} CRITICAL
                  </span>
                  <span className="text-xs font-mono text-zinc-400">{assignedIncident.incident_number}</span>
                </div>
                <h2 className="text-base font-bold text-white mt-1">{assignedIncident.title}</h2>
                <div className="text-xs text-zinc-400 mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span>{assignedIncident.location?.address || 'Koramangala, Bengaluru'}</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10px] text-zinc-500 font-mono">DISPATCH REF</div>
                <div className="text-xs font-bold font-mono text-sky-400">DISP-2026-ALPHA</div>
              </div>
            </div>

            {/* Incident Briefing */}
            <div className="p-3 bg-[#121214] rounded border border-zinc-800 text-xs space-y-1.5">
              <div className="font-semibold text-zinc-300">FIELD SITUATION BRIEFING</div>
              <p className="text-zinc-300 leading-relaxed font-sans">
                {assignedIncident.description}
              </p>
            </div>

            {/* Tactical Navigation Card */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 bg-[#121214] rounded border border-zinc-800">
                <div className="text-[11px] text-zinc-500">Distance to Site</div>
                <div className="text-lg font-bold font-mono text-white mt-0.5">4.8 km</div>
                <div className="text-[10px] text-emerald-400">OSRM Validated Route</div>
              </div>

              <div className="p-3 bg-[#121214] rounded border border-zinc-800">
                <div className="text-[11px] text-zinc-500">Estimated Travel Time</div>
                <div className="text-lg font-bold font-mono text-amber-400 mt-0.5">14 Mins</div>
                <div className="text-[10px] text-zinc-400">Traffic Cleared Priority</div>
              </div>

              <div className="p-3 bg-[#121214] rounded border border-zinc-800">
                <div className="text-[11px] text-zinc-500">Target Equipment</div>
                <div className="text-sm font-semibold text-sky-400 mt-0.5">Water Evacuation & Pumps</div>
                <div className="text-[10px] text-zinc-400">Unit Equipment Confirmed</div>
              </div>
            </div>

            {/* Action Buttons for Field Responders */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-zinc-800">
              <button
                onClick={() => onUpdateTeamStatus(activeTeam.id, 'on_scene')}
                className="flex-1 py-2.5 bg-purple-700 hover:bg-purple-600 text-white font-bold rounded text-xs flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                <span>Mark Arrived On-Scene</span>
              </button>

              <button
                onClick={() => setShowCompletionModal(true)}
                className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded text-xs flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Submit Field Completion Report</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#17171a] border border-zinc-800 rounded p-10 text-center space-y-2">
            <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto" />
            <div className="text-base font-bold text-white">No Pending Active Dispatches</div>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              {activeTeam.name} is on standby. The State Operations Center will alert when an incident requires deployment.
            </p>
          </div>
        )}

        {/* Completion Modal */}
        {showCompletionModal && assignedIncident && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#17171a] border border-zinc-800 rounded p-5 max-w-md w-full space-y-3.5">
              <h3 className="text-base font-bold text-white">Submit Field Debrief Report</h3>
              <p className="text-xs text-zinc-400">
                Enter debrief notes before closing ticket <b className="text-white font-mono">{assignedIncident.incident_number}</b>.
              </p>

              <textarea
                rows={4}
                placeholder="Evacuation completed. Pumped flood water from cellar. Road reopened..."
                value={completionNotes}
                onChange={(e) => setCompletionNotes(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-700 rounded p-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onCompleteMission(assignedIncident.id, completionNotes);
                    setShowCompletionModal(false);
                    setCompletionNotes('');
                  }}
                  className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold rounded"
                >
                  Confirm & Mark Resolved
                </button>
                <button
                  onClick={() => setShowCompletionModal(false)}
                  className="px-4 py-2 bg-zinc-800 text-zinc-400 hover:text-white text-xs rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
