import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Plus, Minus, Crosshair, Layers } from 'lucide-react';
import { Incident } from '../types';

interface LiveIncidentMapCardProps {
  incidents: Incident[];
  onSelectIncident?: (inc: Incident) => void;
}

export const LiveIncidentMapCard: React.FC<LiveIncidentMapCardProps> = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Center on Bengaluru matching the screenshot
      const map = L.map(mapContainerRef.current, {
        center: [12.9716, 77.5946],
        zoom: 11,
        zoomControl: false,
      });

      // CartoDB Dark Matter tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      // Add pins matching screenshot locations:
      // Peenya (North-West, Fire)
      const createIcon = (color: string, iconSymbol: string) => {
        return L.divIcon({
          className: 'custom-map-pin',
          html: `
            <div style="position: relative; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
              <div style="position: absolute; width: 32px; height: 32px; border-radius: 50%; background: ${color}; opacity: 0.3;" class="animate-ping"></div>
              <div style="width: 26px; height: 26px; border-radius: 50%; background: ${color}; border: 2px solid white; display: flex; align-items: center; justify-content: center; font-size: 13px; box-shadow: 0 0 12px ${color};">
                ${iconSymbol}
              </div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });
      };

      // Demonstration Pins
      const pins = [
        { lat: 13.0285, lng: 77.5197, color: '#ef4444', symbol: '🔥', title: 'Peenya Fire Outbreak' },
        { lat: 12.9569, lng: 77.7011, color: '#a855f7', symbol: '🌊', title: 'Marathahalli Flooding' },
        { lat: 13.0033, lng: 77.6966, color: '#eab308', symbol: '⚠️', title: 'KR Puram Wall Collapse' },
        { lat: 12.8500, lng: 77.6600, color: '#3b82f6', symbol: '🚗', title: 'Hosur Road Accident' },
        { lat: 12.9100, lng: 77.4800, color: '#10b981', symbol: '👥', title: 'SDRF Unit 1 Base' },
        { lat: 13.0900, lng: 77.5900, color: '#eab308', symbol: '⚠️', title: 'Yelahanka Warning' },
        { lat: 12.9716, lng: 77.5946, color: '#ef4444', symbol: '📍', title: 'Bengaluru Central Command' },
      ];

      pins.forEach((p) => {
        const marker = L.marker([p.lat, p.lng], { icon: createIcon(p.color, p.symbol) }).addTo(map);
        marker.bindPopup(`<b style="color: #111;">${p.title}</b>`);
      });

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleReset = () => mapInstanceRef.current?.setView([12.9716, 77.5946], 11);

  return (
    <div className="relative rounded-2xl bg-[#141622]/85 backdrop-blur-xl border border-white/10 p-4 shadow-xl flex flex-col h-[380px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-white">Live Incident Map</h2>
          <span className="px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
            Real-time
          </span>
        </div>

        {/* Map Control Tools */}
        <div className="flex items-center gap-1.5 z-20">
          <button
            onClick={handleZoomIn}
            className="w-7 h-7 rounded-lg bg-[#1a1c28]/90 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center text-xs"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-7 h-7 rounded-lg bg-[#1a1c28]/90 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center text-xs"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleReset}
            className="w-7 h-7 rounded-lg bg-[#1a1c28]/90 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center text-xs"
          >
            <Crosshair className="w-3.5 h-3.5" />
          </button>
          <button
            className="w-7 h-7 rounded-lg bg-[#1a1c28]/90 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center text-xs"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative rounded-xl overflow-hidden border border-white/5">
        <div ref={mapContainerRef} className="w-full h-full" />
      </div>

      {/* Bottom Map Legend Bar (matching screenshot) */}
      <div className="flex items-center justify-between pt-3 text-[11px] font-medium text-zinc-300">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
          <span>Fire</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
          <span>Flood</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
          <span>Accident</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
          <span>Building Damage</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Rescue Team</span>
        </div>
      </div>
    </div>
  );
};
