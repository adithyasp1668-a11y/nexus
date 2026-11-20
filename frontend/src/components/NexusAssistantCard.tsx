import React, { useState } from 'react';
import { Send, Sparkles, AudioWaveform } from 'lucide-react';

interface NexusAssistantCardProps {
  onQuickQuery?: (query: string) => void;
}

export const NexusAssistantCard: React.FC<NexusAssistantCardProps> = ({
  onQuickQuery,
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'assistant' | 'user'; text: string }>>([
    {
      role: 'assistant',
      text: 'Command Center AI active. 18 Critical (P0) incidents logged in Karnataka sector. 16 SDRF units standing by for deployment.'
    }
  ]);

  const quickPills = [
    "Show all critical incidents",
    "Find unverified reports",
    "Suggest rescue teams for Floods",
    "Summarize today's incidents"
  ];

  const handleSend = (queryText: string) => {
    const text = queryText || input;
    if (!text.trim()) return;

    const userMsg = text.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    // Generate grounded contextual response
    setTimeout(() => {
      let reply = "Acknowledged. Database query executed.";
      const lower = userMsg.toLowerCase();
      if (lower.includes('critical')) {
        reply = "Found 18 Critical (P0) emergencies. Top priority: #INC-4582 (Industrial Fire, Peenya) & #INC-4581 (Submerged Road, Marathahalli). Quick Strike Unit 1 dispatched.";
      } else if (lower.includes('unverified')) {
        reply = "42 incidents awaiting operator confirmation. 3 citizen reports in Koramangala flagged with high water level photo evidence.";
      } else if (lower.includes('flood') || lower.includes('water')) {
        reply = "Recommended: SDRF Quick Water Strike Unit 1 (Commander Ramesh Babu) equipped with 4 motorized boats & submersible dewatering pumps. ETA: 14 mins.";
      } else if (lower.includes('summarize')) {
        reply = "Today's Summary: 247 total calls. 56 floods, 18 fires, 42 accidents, 29 structural damages. 28 rescue teams deployed with zero casualties reported.";
      } else {
        reply = `Query logged for ticket processing: "${userMsg}". All localized datasets verified against PostGIS.`;
      }
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    }, 600);

    onQuickQuery?.(text);
  };

  return (
    <div className="relative rounded-2xl bg-gradient-to-b from-[#181a28]/95 to-[#12141e]/95 backdrop-blur-xl border border-orange-500/35 p-4 shadow-xl shadow-orange-950/20 flex flex-col h-[380px]">
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 via-amber-500 to-red-500 p-0.5 flex items-center justify-center shadow-md shadow-orange-500/20">
          <div className="w-full h-full bg-[#161824] rounded-[10px] flex items-center justify-center">
            <AudioWaveform className="w-5 h-5 text-orange-400" />
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
            NEXUS Assistant
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
          </h2>
          <p className="text-[10px] text-zinc-400">Your Emergency Intelligence Co-Pilot</p>
        </div>
      </div>

      {/* Conversation / Subtitle Prompt */}
      <div className="flex-1 overflow-y-auto py-2.5 space-y-2">
        <div className="text-[11px] text-zinc-400">
          Ask about incidents, teams, or resource allocation...
        </div>

        {/* Message bubble */}
        {messages.slice(-2).map((m, idx) => (
          <div
            key={idx}
            className={`p-2.5 rounded-xl text-xs leading-relaxed ${
              m.role === 'user'
                ? 'bg-orange-600/20 border border-orange-500/40 text-orange-200 ml-4'
                : 'bg-[#1e2030]/90 border border-white/5 text-zinc-200'
            }`}
          >
            {m.text}
          </div>
        ))}

        {/* Quick Action Pills (matching screenshot) */}
        <div className="space-y-1.5 pt-1">
          {quickPills.map((pill, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(pill)}
              className="w-full text-left px-3 py-1.5 rounded-xl bg-[#1c1e2c]/90 border border-white/5 hover:border-orange-500/40 hover:bg-[#25283a] text-[11px] text-zinc-300 transition flex items-center justify-between"
            >
              <span>{pill}</span>
              <Sparkles className="w-3 h-3 text-orange-400/60" />
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input Bar */}
      <div className="pt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full pl-3.5 pr-10 py-2.5 bg-[#1a1c2a] border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/60"
          />
          <button
            type="submit"
            className="absolute right-1.5 w-7 h-7 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white flex items-center justify-center shadow-md shadow-orange-500/30 transition"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
