"use client";

import { useState } from "react";
import { Mail, Clock, ShieldAlert, CheckCircle2, MessageSquare } from "lucide-react";
import NotesEditor from "./NotesEditor";

// MOCK payload aligning to Phase 5 spec
const MOCK_MESSAGES = [
  {
    id: "msg-1",
    senderEmail: "whale@crypto.fund",
    senderLocation: "New York, USA (via GeoIP)",
    content: "I need an escrow agent for a compliance handoff related to an upcoming token rollout. Can you assist?",
    status: "unread",
    createdAt: "2024-03-22T14:30:00Z",
    notes: ""
  },
  {
    id: "msg-2",
    senderEmail: "retail_trader@gmail.com",
    senderLocation: "London, UK (via GeoIP)",
    content: "I want to arrange a direct transaction meeting in Canary Wharf to purchase BTC securely.",
    status: "contacted",
    createdAt: "2024-03-20T09:15:00Z",
    notes: "Attempted to call. Left VM.\nScheduled follow up for Friday."
  }
];

export default function MessageList() {
  const [messages] = useState(MOCK_MESSAGES);
  const [activeId, setActiveId] = useState<string | null>(messages[0]?.id || null);

  const activeMessage = messages.find(m => m.id === activeId);

  return (
    <div className="flex flex-col md:flex-row h-[75vh] border border-white/10 rounded-3xl overflow-hidden bg-zinc-950 shadow-2xl">
      
      {/* Left Pane - List Directory */}
      <div className="w-full md:w-1/3 border-r border-white/10 bg-zinc-900/30 flex flex-col">
        <div className="p-4 border-b border-white/5 bg-zinc-950/50">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Inbox Leads</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              onClick={() => setActiveId(msg.id)}
              className={`p-4 border-b border-white/5 cursor-pointer transition-colors ${activeId === msg.id ? "bg-indigo-500/10 border-l-4 border-l-indigo-500" : "hover:bg-white/5 border-l-4 border-l-transparent"}`}
            >
              <div className="flex items-start justify-between mb-1">
                <span className={`text-sm font-semibold truncate ${msg.status === "unread" ? "text-white" : "text-gray-400"}`}>
                  {msg.senderEmail}
                </span>
                {msg.status === "unread" && <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5" />}
              </div>
              <p className="text-xs text-gray-500 truncate">{msg.content}</p>
              <div className="flex items-center justify-between mt-3 text-[10px] text-gray-500 font-mono">
                <span>{new Date(msg.createdAt).toLocaleDateString()}</span>
                <span className="uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                  {msg.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Pane - Detail View */}
      <div className="w-full md:w-2/3 flex flex-col bg-zinc-950/80">
        {activeMessage ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col">
            
            {/* Thread Header */}
            <div className="border-b border-white/10 pb-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-blue-500/20 flex items-center justify-center border border-white/10">
                    <Mail className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{activeMessage.senderEmail}</h3>
                    <p className="text-xs text-indigo-400 font-mono mt-0.5 flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      OTP Verified Dispatch
                    </p>
                  </div>
                </div>
                
                <span className="text-xs text-gray-500 bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {new Date(activeMessage.createdAt).toLocaleString()}
                </span>
              </div>
              
              <p className="text-sm text-gray-400 bg-black/20 px-3 py-2 rounded-lg border border-white/5 font-mono inline-block">
                Location Data: {activeMessage.senderLocation}
              </p>
            </div>

            {/* Read Content */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-gray-300 leading-relaxed text-sm mb-auto">
              {activeMessage.content}
            </div>

            {/* Notes Injection */}
            <div className="mt-8 flex-1 flex flex-col min-h-[200px]">
              <NotesEditor messageId={activeMessage.id} initialNotes={activeMessage.notes} />
            </div>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
            <MessageSquare className="w-12 h-12 mb-4 opacity-50" />
            <p>Select a dispatched lead to view contents.</p>
          </div>
        )}
      </div>

    </div>
  );
}
