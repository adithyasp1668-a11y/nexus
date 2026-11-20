import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Incident, RescueTeam } from '../types';

interface GisMapProps {
  incidents: Incident[];
  selectedIncident: Incident | null;
  onSelectIncident: (incident: Incident) => void;
  rescueTeams?: RescueTeam[];
}

export const GisMap: React.FC<GisMapProps> = ({
  incidents,
  selectedIncident,
  onSelectIncident,
  rescueTeams = []
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Center on Bengaluru / Karnataka
    const defaultLat = 12.9716;
    const defaultLng = 77.5946;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [defaultLat, defaultLng],
        zoom: 12,
        zoomControl: false,
      });

      // Professional dark tiles from CartoDB Dark Matter
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update incident and team markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    // 1. Plot Incidents
    incidents.forEach((inc) => {
      const isSelected = selectedIncident?.id === inc.id;
      const lat = inc.location?.latitude || 12.9716;
      const lng = inc.location?.longitude || 77.5946;

      let color = '#3b82f6'; // P3
      let pulseClass = '';
      if (inc.priority === 'P0') {
        color = '#ef4444';
        pulseClass = 'animate-ping';
      } else if (inc.priority === 'P1') {
        color = '#f97316';
      } else if (inc.priority === 'P2') {
        color = '#eab308';
      }

      const iconHtml = `
        <div style="position: relative; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
          ${inc.priority === 'P0' ? `<div style="position: absolute; width: 30px; height: 30px; border-radius: 50%; background-color: ${color}; opacity: 0.4;" class="${pulseClass}"></div>` : ''}
          <div style="
            width: ${isSelected ? '28px' : '22px'}; 
            height: ${isSelected ? '28px' : '22px'}; 
            background: ${color}; 
            border: 2px solid ${isSelected ? '#ffffff' : '#1e293b'}; 
            border-radius: 50%; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            box-shadow: 0 4px 10px rgba(0,0,0,0.5);
            font-size: 10px;
            font-weight: 800;
            color: #ffffff;
            font-family: monospace;
          ">
            ${inc.priority}
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'nexus-map-marker',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker([lat, lng], { icon: customIcon });
      marker.on('click', () => {
        onSelectIncident(inc);
      });

      marker.bindPopup(`
        <div style="color: #0f172a; font-family: sans-serif; font-size: 12px; min-width: 180px;">
          <div style="font-weight: 700; color: #b91c1c; font-size: 13px; margin-bottom: 2px;">
            [${inc.priority}] ${inc.category.toUpperCase().replace('_', ' ')}
          </div>
          <div style="font-weight: 600; margin-bottom: 4px;">${inc.title}</div>
          <div style="color: #475569; font-size: 11px; margin-bottom: 6px;">📍 ${inc.location?.address || 'Karnataka Area'}</div>
          <div style="display: flex; justify-content: space-between; font-size: 10px; color: #64748b; border-top: 1px solid #cbd5e1; padding-top: 4px;">
            <span>Status: <b>${inc.status.toUpperCase()}</b></span>
            <span>Ticket: ${inc.incident_number}</span>
          </div>
        </div>
      `);

      marker.addTo(layer);
    });

    // 2. Plot Rescue Teams
    rescueTeams.forEach((team) => {
      const lat = team.current_location?.latitude || 12.9716;
      const lng = team.current_location?.longitude || 77.5946;

      const teamIconHtml = `
        <div style="
          width: 24px; 
          height: 24px; 
          background: #0284c7; 
          border: 2px solid #ffffff; 
          border-radius: 4px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          box-shadow: 0 2px 6px rgba(0,0,0,0.4);
          color: #ffffff;
          font-size: 11px;
        ">
          🚒
        </div>
      `;

      const teamIcon = L.divIcon({
        html: teamIconHtml,
        className: 'nexus-team-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const teamMarker = L.marker([lat, lng], { icon: teamIcon });
      teamMarker.bindPopup(`
        <div style="color: #0f172a; font-family: sans-serif; font-size: 12px;">
          <div style="font-weight: 700; color: #0369a1;">🚒 ${team.name}</div>
          <div style="color: #475569; font-size: 11px;">Leader: ${team.leader_name}</div>
          <div style="font-size: 10px; color: #16a34a; font-weight: 600;">STATUS: ${team.availability.toUpperCase()}</div>
        </div>
      `);
      teamMarker.addTo(layer);
    });

    // Pan to selected incident if available
    if (selectedIncident && selectedIncident.location) {
      map.flyTo([selectedIncident.location.latitude, selectedIncident.location.longitude], 14, {
        duration: 0.8
      });
    }
  }, [incidents, selectedIncident, rescueTeams, onSelectIncident]);

  return (
    <div className="relative w-full h-full min-h-[400px] overflow-hidden border-0">
      <div ref={mapContainerRef} className="w-full h-full z-10" />

      {/* Map Legend Overlay */}
      <div className="absolute top-3 right-3 z-20 bg-[#17171ae6] backdrop-blur border border-zinc-800 rounded p-2 text-[11px] shadow-lg pointer-events-auto">
        <div className="font-semibold text-zinc-300 mb-1 pb-1 border-b border-zinc-800 flex items-center justify-between gap-4">
          <span>EMERGENCY PRIORITY</span>
          <span className="text-[9px] text-zinc-400 font-mono">MAP</span>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
            <span className="text-zinc-200 font-mono font-medium">P0 Critical</span>
            <span className="text-[10px] text-zinc-400">(Immediate)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
            <span className="text-zinc-200 font-mono font-medium">P1 High</span>
            <span className="text-[10px] text-zinc-400">(Severe)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
            <span className="text-zinc-200 font-mono font-medium">P2 Medium</span>
            <span className="text-[10px] text-zinc-400">(Moderate)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-500"></span>
            <span className="text-zinc-200 font-mono font-medium">P3 Low</span>
            <span className="text-[10px] text-zinc-400">(Advisory)</span>
          </div>
          <div className="flex items-center gap-2 pt-1 border-t border-zinc-800 text-sky-400">
            <span>🚒</span>
            <span className="font-medium text-zinc-300">Rescue Units</span>
          </div>
        </div>
      </div>
    </div>
  );
};
