import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { KpiMetricsRow } from './components/KpiMetricsRow';
import { LiveIncidentMapCard } from './components/LiveIncidentMapCard';
import { RecentIncidentsCard } from './components/RecentIncidentsCard';
import { NexusAssistantCard } from './components/NexusAssistantCard';
import { BottomAnalyticsRow } from './components/BottomAnalyticsRow';
import { ReportEmergencyModal } from './components/ReportEmergencyModal';
import { Incident } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('command');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [totalIncidents, setTotalIncidents] = useState(247);
  const [criticalIncidents, setCriticalIncidents] = useState(18);

  // Demo incident dataset
  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: 1,
      incident_number: "INC-4582",
      title: "Major fire near industrial area",
      description: "Chemical warehouse caught fire near Peenya Industrial Area. Toxic fumes spreading.",
      category: "fire",
      priority: "P0",
      status: "verified",
      location: { latitude: 13.0285, longitude: 77.5197, address: "Peenya, Bengaluru" },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      incident_number: "INC-4581",
      title: "Road flooding, vehicles stranded",
      description: "Water logging under railway bridge, 12 vehicles stalled, boat evacuation deployed.",
      category: "flooded_road",
      priority: "P1",
      status: "dispatched",
      location: { latitude: 12.9569, longitude: 77.7011, address: "Marathahalli, Bengaluru" },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]);

  const handleCreateReport = (reportData: any) => {
    setTotalIncidents((prev) => prev + 1);
    if (reportData.category === 'fire' || reportData.category === 'flooded_road') {
      setCriticalIncidents((prev) => prev + 1);
    }

    const newId = incidents.length + 1;
    const newInc: Incident = {
      id: newId,
      incident_number: `INC-45${82 + newId}`,
      title: reportData.description.slice(0, 40) || 'Citizen Emergency Report',
      description: reportData.description,
      category: reportData.category,
      priority: reportData.category === 'fire' ? 'P0' : 'P1',
      status: 'reported',
      location: reportData.location,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setIncidents((prev) => [newInc, ...prev]);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden select-none bg-cover bg-center font-sans">
      {/* 1. Left Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      {/* 2. Main Dashboard Working View */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Top Header */}
        <TopHeader />

        {/* Top 5 Metric Cards */}
        <div className="my-2">
          <KpiMetricsRow
            totalCount={totalIncidents}
            criticalCount={criticalIncidents}
          />
        </div>

        {/* Middle Section: Live Map, Recent Incidents, NEXUS Assistant */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 px-6 my-2 shrink-0">
          {/* Map (5.5 cols on XL) */}
          <div className="xl:col-span-6">
            <LiveIncidentMapCard incidents={incidents} />
          </div>

          {/* Recent Incidents (3.2 cols on XL) */}
          <div className="xl:col-span-3">
            <RecentIncidentsCard onViewAll={() => setActiveTab('incidents')} />
          </div>

          {/* NEXUS AI Assistant (3.3 cols on XL) */}
          <div className="xl:col-span-3">
            <NexusAssistantCard />
          </div>
        </div>

        {/* Bottom Section: Categories Donut, 7-Day Trend, Rescue Team Status */}
        <div className="my-2">
          <BottomAnalyticsRow />
        </div>
      </div>

      {/* Report Emergency SOS Modal */}
      <ReportEmergencyModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onSubmit={handleCreateReport}
      />
    </div>
  );
}
