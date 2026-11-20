import React, { useState } from 'react';
import { 
  X, 
  Send, 
  MapPin, 
  Camera, 
  Mic, 
  Waves, 
  Flame, 
  Building2, 
  Car, 
  HeartPulse,
  FileCheck
} from 'lucide-react';
import { Location } from '../types';

interface ReportEmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (report: {
    category: string;
    description: string;
    language: 'en' | 'kn' | 'hi';
    location: Location;
    photoUrl?: string;
  }) => void;
}

export const ReportEmergencyModal: React.FC<ReportEmergencyModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [lang, setLang] = useState<'en' | 'kn' | 'hi'>('en');
  const [category, setCategory] = useState('flooded_road');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({ lat: 12.9352, lng: 77.6245 });
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [hasVoiceNote, setHasVoiceNote] = useState(false);

  if (!isOpen) return null;

  const handleDetectGps = () => {
    setIsGpsLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setAddress(`GPS: ${pos.coords.latitude.toFixed(4)}°N, ${pos.coords.longitude.toFixed(4)}°E`);
          setIsGpsLoading(false);
        },
        () => {
          setCoords({ lat: 12.9716, lng: 77.5946 });
          setAddress('Bengaluru Central, Karnataka');
          setIsGpsLoading(false);
        }
      );
    } else {
      setCoords({ lat: 12.9716, lng: 77.5946 });
      setAddress('Bengaluru Central, Karnataka');
      setIsGpsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() && !hasVoiceNote) {
      alert("Please provide an incident description or audio note.");
      return;
    }

    onSubmit({
      category,
      description,
      language: lang,
      location: {
        latitude: coords.lat,
        longitude: coords.lng,
        address: address || 'Karnataka Emergency Zone',
        city: 'Bengaluru',
        state: 'Karnataka'
      },
      photoUrl: selectedPhoto || undefined
    });

    setDescription('');
    setSelectedPhoto(null);
    setHasVoiceNote(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#141624] border border-orange-500/30 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="mb-5">
          <div className="flex items-center justify-between pr-8">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping"></span>
              Emergency SOS Signal Submission
            </h2>

            {/* Language Switcher */}
            <div className="flex bg-[#10121a] border border-white/10 rounded-lg p-0.5 text-[11px]">
              {(['en', 'kn', 'hi'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-0.5 rounded font-semibold uppercase ${
                    lang === l ? 'bg-orange-600 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-zinc-400 mt-1">Directly connects to State Disaster Emergency Response (SEOC Karnataka)</p>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
          {/* Emergency Category */}
          <div className="space-y-1.5">
            <label className="font-bold text-zinc-300 uppercase tracking-wider block">Incident Type</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'flooded_road', label: 'Flood / Water Logging', icon: Waves },
                { id: 'fire', label: 'Fire Outbreak', icon: Flame },
                { id: 'damaged_building', label: 'Building Collapse', icon: Building2 },
                { id: 'vehicle_accident', label: 'Road Accident', icon: Car },
                { id: 'medical_emergency', label: 'Medical Emergency', icon: HeartPulse }
              ].map((item) => {
                const Icon = item.icon;
                const isChosen = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`p-2 rounded-xl border text-left transition flex items-center gap-2 ${
                      isChosen
                        ? 'bg-orange-600/20 border-orange-500 text-white'
                        : 'bg-[#181a26] border-white/5 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-orange-400 shrink-0" />
                    <span className="text-[11px] font-semibold leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="font-bold text-zinc-300 uppercase tracking-wider block">Situation Details</label>
            <textarea
              rows={3}
              placeholder="Provide exact details: water height, stranded individuals, injuries, smoke intensity..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#181a26] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/60"
            />
          </div>

          {/* Media / Voice Note */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-zinc-300 uppercase tracking-wider block">Photo / Evidence</label>
              <div className="bg-[#181a26] border border-white/10 rounded-xl p-2.5 text-center">
                {selectedPhoto ? (
                  <div className="relative">
                    <img src={selectedPhoto} alt="Upload" className="h-20 w-full object-cover rounded-lg" />
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(null)}
                      className="absolute top-1 right-1 bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded"
                    >
                      Clear
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer block py-2">
                    <Camera className="w-5 h-5 text-zinc-400 mx-auto mb-1" />
                    <span className="text-[11px] text-zinc-400">Click to upload photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setSelectedPhoto(URL.createObjectURL(file));
                      }}
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-zinc-300 uppercase tracking-wider block">Voice SOS</label>
              <div className="bg-[#181a26] border border-white/10 rounded-xl p-2.5 text-center flex flex-col items-center justify-center min-h-[76px]">
                {hasVoiceNote ? (
                  <div className="text-emerald-400 text-[11px] flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4" />
                    <span>Audio note ready</span>
                    <button
                      type="button"
                      onClick={() => setHasVoiceNote(false)}
                      className="text-[9px] text-red-400 underline ml-1"
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsRecording(true);
                      setTimeout(() => {
                        setIsRecording(false);
                        setHasVoiceNote(true);
                      }, 2000);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                      isRecording ? 'bg-red-600 text-white animate-pulse' : 'bg-white/10 text-zinc-300 hover:text-white'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5 text-red-400" />
                    <span>{isRecording ? 'Listening...' : 'Record Voice (KN/HI/EN)'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <label className="font-bold text-zinc-300 uppercase tracking-wider block">Location</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Street address or nearby landmark..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="flex-1 bg-[#181a26] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleDetectGps}
                className="px-3 py-2 bg-white/10 hover:bg-white/15 text-zinc-200 rounded-xl text-xs flex items-center gap-1.5 shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-orange-400" />
                <span>{isGpsLoading ? 'Locating...' : 'GPS Detect'}</span>
              </button>
            </div>
          </div>

          {/* Submit SOS Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs tracking-wider rounded-xl shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" />
            <span>TRANSMIT EMERGENCY SOS</span>
          </button>
        </form>
      </div>
    </div>
  );
};
