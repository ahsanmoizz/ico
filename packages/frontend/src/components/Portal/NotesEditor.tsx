"use client";

import { useState, useEffect } from "react";
import { Save, Loader2 } from "lucide-react";
import { apiClient } from "../../lib/api/client";

interface Props {
  messageId: string;
  initialNotes?: string;
}

export default function NotesEditor({ messageId, initialNotes = "" }: Props) {
  const [content, setContent] = useState(initialNotes);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "error">("idle");

  // Reset local state if message selection changes
  useEffect(() => {
    setContent(initialNotes);
    setSaveStatus("idle");
  }, [messageId, initialNotes]);

  const saveNotes = async () => {
    if (content === initialNotes) return; // Prevent useless PATCH requests
    
    setIsSaving(true);
    setSaveStatus("idle");

    try {
      // Intentionally coupling with Phase 5 endpoints
      await apiClient.patch(`/agents/me/messages/${messageId}/notes`, { notes: content });
      setSaveStatus("saved");
      
      // Clear generic saved state indicator after 2 seconds
      setTimeout(() => setSaveStatus("idle"), 2000);
    } catch (err) {
      console.error(err);
      setSaveStatus("error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 border border-white/5 rounded-2xl overflow-hidden mt-6">
      <div className="bg-zinc-900 border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-white">Internal Agent Notes</h4>
        
        <div className="flex items-center gap-2">
          {saveStatus === "saved" && <span className="text-xs text-emerald-400">Saved securely</span>}
          {saveStatus === "error" && <span className="text-xs text-red-400">Save failed</span>}
          
          <button 
            onClick={saveNotes}
            disabled={isSaving || content === initialNotes}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin"/> : <Save className="w-3.5 h-3.5" />}
            Save
          </button>
        </div>
      </div>

      <textarea 
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Drop private CRM tracking details, contact logs, or memo records here. These notes are exclusively visible to you and the DAILY admin team."
        className="flex-1 w-full bg-transparent resize-none p-4 text-sm text-gray-300 focus:outline-none focus:ring-0"
      />
    </div>
  );
}
