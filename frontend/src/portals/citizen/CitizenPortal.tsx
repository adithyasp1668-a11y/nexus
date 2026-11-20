import React, { useState } from 'react';
import { 
  ShieldAlert, 
  MapPin, 
  Camera, 
  Mic, 
  Send, 
  Search, 
  CheckCircle2, 
  FileCheck,
  Flame,
  Waves,
  Building2,
  Car,
  HeartPulse
} from 'lucide-react';
import { Incident, Location } from '../../types';

interface CitizenPortalProps {
  onSubmitReport: (report: {
    category: string;
    description: string;
    language: 'en' | 'kn' | 'hi';
    location: Location;
    photoUrl?: string;
  }) => string; // Returns ticket ID
  incidents: Incident[];
}

const I18N = {
  en: {
    portalTitle: "Citizen Emergency Incident Reporting",
    tagline: "Direct transmission to Karnataka State Emergency Response & Rescue Units.",
    newReport: "Report Emergency (SOS)",
    trackReport: "Track Reference Ticket",
    emergencyCategory: "Emergency Classification",
    describeEmergency: "Describe What Happened",
    describePlaceholder: "Provide details: water level, trapped individuals, injuries, nearest landmark...",
    locationTitle: "Location Details",
    autoGps: "Use My GPS Location",
    manualAddress: "Street Address or Landmark",
    addPhoto: "Upload Photo / Video Evidence",
    recordVoice: "Record Voice Message",
    submitButton: "TRANSMIT EMERGENCY REPORT",
    trackingTitle: "Track Incident by Reference Number",
    trackPlaceholder: "e.g., NEXUS-2026-0001",
    trackButton: "Search Case",
    flood: "Flooding / Water Logging",
    fire: "Fire Outbreak",
    collapse: "Building Collapse",
    accident: "Road Accident",
    medical: "Medical Emergency"
  },
  kn: {
    portalTitle: "ನಾಗರಿಕ ತುರ್ತು ವರದಿ ಪೋರ್ಟಲ್",
    tagline: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ತುರ್ತು ಕಾರ್ಯಾಚರಣೆ ಕೇಂದ್ರಕ್ಕೆ ನೇರ ಸಂಪರ್ಕ.",
    newReport: "ತುರ್ತು ವರದಿ ಸಲ್ಲಿಸಿ (SOS)",
    trackReport: "ಟಿಕೆಟ್ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ",
    emergencyCategory: "ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ವರ್ಗ",
    describeEmergency: "ಘಟನೆಯ ಸಂಪೂರ್ಣ ವಿವರ",
    describePlaceholder: "ನೀರಿನ ಮಟ್ಟ, ಸಿಲುಕಿರುವ ಜನರ ಸಂಖ್ಯೆ, ಗಾಯಗೊಂಡವರು, ಬೀದಿ ಹೆಸರು...",
    locationTitle: "ಸ್ಥಳದ ವಿವರಗಳು",
    autoGps: "ಜಿಪಿಎಸ್ ಸ್ಥಳ ಗುರುತಿಸಿ",
    manualAddress: "ವಿಳಾಸ ಅಥವಾ ಪ್ರಮುಖ ಸ್ಥಳ",
    addPhoto: "ಫೋಟೋ / ವೀಡಿಯೊ ಲಗತ್ತಿಸಿ",
    recordVoice: "ಧ್ವನಿ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
    submitButton: "ತುರ್ತು ವರದಿ ಕಳುಹಿಸಿ (SOS)",
    trackingTitle: "ಟಿಕೆಟ್ ಸಂಖ್ಯೆಯಿಂದ ಸ್ಥಿತಿ ತಿಳಿಯಿರಿ",
    trackPlaceholder: "ಉದಾ: NEXUS-2026-0001",
    trackButton: "ಸ್ಥಿತಿ ಹುಡುಕಿ",
    flood: "ಪ್ರವಾಹ / ಮುಳುಗಡೆ",
    fire: "ಬೆಂಕಿ ಅನಾಹುತ",
    collapse: "ಕಟ್ಟಡ ಹಾನಿ / ಕುಸಿತ",
    accident: "ವಾಹನ ಅಪಘಾತ",
    medical: "ತುರ್ತು ಚಿಕಿತ್ಸೆ"
  },
  hi: {
    portalTitle: "नागरिक आपातकालीन रिपोर्टिंग",
    tagline: "राज्य आपातकालीन प्रतिक्रिया और राहत दलों को सीधा संदेश।",
    newReport: "आपातकालीन रिपोर्ट दर्ज करें (SOS)",
    trackReport: "टिकट संख्या से खोजें",
    emergencyCategory: "आपदा का प्रकार चुनें",
    describeEmergency: "घटना का विवरण दें",
    describePlaceholder: "जल स्तर, फंसे हुए लोग, चोटें, नजदीकी लैंडमार्क...",
    locationTitle: "स्थान का विवरण",
    autoGps: "मेरा GPS स्थान चुनें",
    manualAddress: "सड़क का पता या लैंडमार्क",
    addPhoto: "फोटो / वीडियो अपलोड करें",
    recordVoice: "आवाज संदेश रिकॉर्ड करें",
    submitButton: "आपातकालीन SOS भेजें",
    trackingTitle: "टिकट संख्या द्वारा स्थिति देखें",
    trackPlaceholder: "उदा: NEXUS-2026-0001",
    trackButton: "स्थिति देखें",
    flood: "बाढ़ / जलभराव",
    fire: "आग लगना",
    collapse: "इमारत क्षति / ढहना",
    accident: "सड़क दुर्घटना",
    medical: "चिकित्सा आपातकाल"
  }
};

export const CitizenPortal: React.FC<CitizenPortalProps> = ({
  onSubmitReport,
  incidents
}) => {
  const [lang, setLang] = useState<'en' | 'kn' | 'hi'>('en');
  const [tab, setTab] = useState<'report' | 'track'>('report');

  const [category, setCategory] = useState('flooded_road');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({ lat: 12.9352, lng: 77.6245 });
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [hasVoiceNote, setHasVoiceNote] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const [searchTicket, setSearchTicket] = useState('');
  const [trackedIncident, setTrackedIncident] = useState<Incident | null>(null);

  const t = I18N[lang];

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() && !hasVoiceNote) {
      alert("Please provide an emergency description or voice note.");
      return;
    }

    const ticketNumber = onSubmitReport({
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

    setSubmittedTicket(ticketNumber);
    setDescription('');
    setSelectedPhoto(null);
    setHasVoiceNote(false);
  };

  const handleTrack = () => {
    const found = incidents.find(
      (i) => i.incident_number.toLowerCase() === searchTicket.trim().toLowerCase()
    );
    setTrackedIncident(found || null);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#121214] text-zinc-100 p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-3xl space-y-5">
        {/* Header & Language Selector */}
        <div className="bg-[#17171a] border border-zinc-800 rounded p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-red-500 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              State Disaster Emergency Intake
            </div>
            <h1 className="text-lg font-bold text-white mt-1">{t.portalTitle}</h1>
            <p className="text-xs text-zinc-400 mt-0.5">{t.tagline}</p>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center bg-[#121214] border border-zinc-700 rounded p-1 text-xs self-start sm:self-auto">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded font-medium transition ${
                lang === 'en' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('kn')}
              className={`px-3 py-1 rounded font-medium transition ${
                lang === 'kn' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              ಕನ್ನಡ
            </button>
            <button
              onClick={() => setLang('hi')}
              className={`px-3 py-1 rounded font-medium transition ${
                lang === 'hi' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-zinc-800 text-sm font-semibold">
          <button
            onClick={() => setTab('report')}
            className={`pb-2.5 px-4 border-b-2 transition ${
              tab === 'report' ? 'border-red-600 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-300'
            }`}
          >
            {t.newReport}
          </button>
          <button
            onClick={() => setTab('track')}
            className={`pb-2.5 px-4 border-b-2 transition ${
              tab === 'track' ? 'border-zinc-400 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-300'
            }`}
          >
            {t.trackReport}
          </button>
        </div>

        {/* Submission Confirmation Alert */}
        {submittedTicket && (
          <div className="p-4 bg-emerald-950/90 border border-emerald-700 rounded text-emerald-100 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-sm">Emergency Transmission Confirmed</div>
              <p className="text-xs text-emerald-200">
                Assigned Case Ticket: <b className="font-mono text-white bg-emerald-900 px-2 py-0.5 rounded">{submittedTicket}</b>.
                Emergency dispatchers at the State Control Center have received this location.
              </p>
              <button
                onClick={() => {
                  setSearchTicket(submittedTicket);
                  setTab('track');
                  setSubmittedTicket(null);
                  handleTrack();
                }}
                className="text-xs text-white underline font-semibold mt-2 inline-block"
              >
                Track Live Response Timeline &rarr;
              </button>
            </div>
          </div>
        )}

        {/* TAB 1: REPORT EMERGENCY FORM */}
        {tab === 'report' && (
          <form onSubmit={handleSubmit} className="bg-[#17171a] border border-zinc-800 rounded p-5 space-y-5">
            {/* Category Selector */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t.emergencyCategory}
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'flooded_road', label: t.flood, icon: Waves },
                  { id: 'fire', label: t.fire, icon: Flame },
                  { id: 'damaged_building', label: t.collapse, icon: Building2 },
                  { id: 'vehicle_accident', label: t.accident, icon: Car },
                  { id: 'medical_emergency', label: t.medical, icon: HeartPulse }
                ].map((item) => {
                  const Icon = item.icon;
                  const isChosen = category === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCategory(item.id)}
                      className={`p-2.5 rounded border text-left transition flex items-center gap-2.5 ${
                        isChosen
                          ? 'bg-[#242429] border-red-600 text-white'
                          : 'bg-[#121214] border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 text-red-500" />
                      <span className="text-xs font-medium leading-tight">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description Text */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t.describeEmergency}
              </label>
              <textarea
                rows={3}
                placeholder={t.describePlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#121214] border border-zinc-800 rounded p-3 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 leading-relaxed"
              />
            </div>

            {/* Evidence & Voice Note Intake */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Photo Upload */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                  {t.addPhoto}
                </label>
                <div className="bg-[#121214] border border-zinc-800 rounded p-3 text-center">
                  {selectedPhoto ? (
                    <div className="relative">
                      <img src={selectedPhoto} alt="Evidence" className="h-24 w-full object-cover rounded" />
                      <button
                        type="button"
                        onClick={() => setSelectedPhoto(null)}
                        className="absolute top-1 right-1 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block py-2">
                      <Camera className="w-5 h-5 text-zinc-500 mx-auto mb-1" />
                      <span className="text-xs text-zinc-400">Attach photo / video</span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = URL.createObjectURL(file);
                            setSelectedPhoto(url);
                          }
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Voice Note Recording */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                  {t.recordVoice}
                </label>
                <div className="bg-[#121214] border border-zinc-800 rounded p-3 text-center flex flex-col items-center justify-center min-h-[82px]">
                  {hasVoiceNote ? (
                    <div className="text-emerald-400 text-xs flex items-center gap-2">
                      <FileCheck className="w-4 h-4" />
                      <span>Audio recorded (Kannada / Hindi / English)</span>
                      <button
                        type="button"
                        onClick={() => setHasVoiceNote(false)}
                        className="text-[10px] text-red-400 underline ml-2"
                      >
                        Retake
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
                      className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-semibold ${
                        isRecording
                          ? 'bg-red-700 text-white'
                          : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
                      }`}
                    >
                      <Mic className="w-4 h-4 text-red-400" />
                      <span>{isRecording ? 'Listening...' : 'Record Audio SOS'}</span>
                    </button>
                  )}
                  <span className="text-[10px] text-zinc-500 mt-1.5">
                    Transcribed automatically
                  </span>
                </div>
              </div>
            </div>

            {/* Location Section */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t.locationTitle}
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t.manualAddress}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="flex-1 bg-[#121214] border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleDetectGps}
                  className="px-3 py-2 bg-zinc-800 hover:bg-zinc-750 text-zinc-200 rounded text-xs flex items-center gap-1.5 shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  <span>{isGpsLoading ? 'Locating...' : t.autoGps}</span>
                </button>
              </div>

              <div className="text-[11px] text-zinc-500 font-mono">
                COORDINATES: {coords.lat.toFixed(4)}°N, {coords.lng.toFixed(4)}°E (Bengaluru/Karnataka)
              </div>
            </div>

            {/* SOS Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-bold text-sm tracking-wide rounded flex items-center justify-center gap-2 transition"
            >
              <Send className="w-4 h-4" />
              <span>{t.submitButton}</span>
            </button>
          </form>
        )}

        {/* TAB 2: TRACK REPORT */}
        {tab === 'track' && (
          <div className="bg-[#17171a] border border-zinc-800 rounded p-5 space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t.trackingTitle}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder={t.trackPlaceholder}
                  value={searchTicket}
                  onChange={(e) => setSearchTicket(e.target.value)}
                  className="flex-1 bg-[#121214] border border-zinc-800 rounded px-3.5 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none font-mono"
                />
                <button
                  onClick={handleTrack}
                  className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white font-medium rounded text-xs flex items-center gap-1.5"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.trackButton}</span>
                </button>
              </div>
            </div>

            {/* Tracking Result Progression */}
            {trackedIncident ? (
              <div className="bg-[#1c1c20] border border-zinc-800 rounded p-4 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <div>
                    <span className="text-xs font-mono text-zinc-400">{trackedIncident.incident_number}</span>
                    <h3 className="text-base font-bold text-white">{trackedIncident.title}</h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono ${
                    trackedIncident.priority === 'P0' ? 'bg-red-700 text-white' : 'bg-orange-700 text-white'
                  }`}>
                    {trackedIncident.priority}
                  </span>
                </div>

                {/* Response Timeline Steps */}
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Emergency Response Milestones
                  </div>

                  <div className="relative pl-6 space-y-3.5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
                    <div className="relative flex items-center gap-3">
                      <span className="absolute -left-6 w-4 h-4 rounded-full bg-emerald-600 border border-zinc-900 flex items-center justify-center text-[9px] text-white font-bold">✓</span>
                      <div>
                        <div className="text-xs font-semibold text-white">Emergency Signal Logged</div>
                        <div className="text-[10px] text-zinc-400">Transmitted to Karnataka Emergency Operations Center</div>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-3">
                      <span className={`absolute -left-6 w-4 h-4 rounded-full flex items-center justify-center text-[9px] text-white font-bold border border-zinc-900 ${
                        trackedIncident.status !== 'reported' ? 'bg-emerald-600' : 'bg-zinc-700'
                      }`}>
                        {trackedIncident.status !== 'reported' ? '✓' : '2'}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">Verified by Duty Officer</div>
                        <div className="text-[10px] text-zinc-400">Priority and geographic perimeter confirmed</div>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-3">
                      <span className={`absolute -left-6 w-4 h-4 rounded-full flex items-center justify-center text-[9px] text-white font-bold border border-zinc-900 ${
                        trackedIncident.status === 'dispatched' || trackedIncident.status === 'resolved' ? 'bg-sky-600' : 'bg-zinc-700'
                      }`}>
                        {trackedIncident.status === 'dispatched' || trackedIncident.status === 'resolved' ? '✓' : '3'}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">Rescue Teams Dispatched</div>
                        <div className="text-[10px] text-zinc-400">Emergency units responding to site</div>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-3">
                      <span className={`absolute -left-6 w-4 h-4 rounded-full flex items-center justify-center text-[9px] text-white font-bold border border-zinc-900 ${
                        trackedIncident.status === 'resolved' ? 'bg-emerald-600' : 'bg-zinc-700'
                      }`}>
                        {trackedIncident.status === 'resolved' ? '✓' : '4'}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">Situation Cleared & Secured</div>
                        <div className="text-[10px] text-zinc-400">Rescue mission marked complete</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : searchTicket ? (
              <div className="p-5 bg-[#121214] border border-zinc-800 rounded text-center text-zinc-500 text-xs">
                No active case found for ticket "{searchTicket}". Please check the reference code.
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};
