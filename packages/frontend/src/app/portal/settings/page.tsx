"use client";

import { useState } from "react";
import { Save, Lock, MapPin, Eye, EyeOff } from "lucide-react";
import { apiClient } from "../../../lib/api/client";

export default function ProfileSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  
  // MOCK: Typically hydrated from the Context Provider
  const [privacies, setPrivacies] = useState({
    showEmail: false,
    showPhone: true,
    showAddress: false,
  });

  const togglePrivacy = (key: keyof typeof privacies) => {
    setPrivacies(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const saveSettings = async () => {
    setIsLoading(true);
    try {
      // Intentionally bridging to Phase 2 Agent Settings API
      await apiClient.patch("/agents/me/settings", { privacySettings: privacies });
      // Fake delay for UI
      await new Promise((r) => setTimeout(r, 600));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-2">Profile & Privacy Settings</h1>
      <p className="text-gray-400 text-sm mb-8">
        Control what the public sees. Toggling a field off ensures it is masked in the Directory UI, preventing untargeted scraping.
      </p>

      <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6 space-y-6">
        
        {/* Email Privacy */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="space-y-1">
            <h3 className="text-white font-medium flex items-center gap-2">
              Corporate Email Privacy
            </h3>
            <p className="text-sm text-gray-500">Hide your raw email address on public profiles.</p>
          </div>
          <button
            onClick={() => togglePrivacy("showEmail")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${privacies.showEmail ? "bg-indigo-500" : "bg-zinc-800"}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${privacies.showEmail ? "translate-x-6" : "translate-x-1"}`} />
          </button>
        </div>

        {/* Phone Privacy */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="space-y-1">
            <h3 className="text-white font-medium flex items-center gap-2">
              WhatsApp / Phone Privacy
            </h3>
            <p className="text-sm text-gray-500">Allow visitors to see your direct dial.</p>
          </div>
          <button
            onClick={() => togglePrivacy("showPhone")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${privacies.showPhone ? "bg-indigo-500" : "bg-zinc-800"}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${privacies.showPhone ? "translate-x-6" : "translate-x-1"}`} />
          </button>
        </div>

        {/* Physical Address Privacy */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-white font-medium flex items-center gap-2">
              Office Location Privacy
            </h3>
            <p className="text-sm text-gray-500">Abstract your office location to City/State level.</p>
          </div>
          <button
            onClick={() => togglePrivacy("showAddress")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${privacies.showAddress ? "bg-indigo-500" : "bg-zinc-800"}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${privacies.showAddress ? "translate-x-6" : "translate-x-1"}`} />
          </button>
        </div>

      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={saveSettings}
          disabled={isLoading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors disabled:opacity-50"
        >
          {isLoading ? <Lock className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {isLoading ? "Encrypting..." : "Save Privacy Map"}
        </button>
      </div>

    </div>
  );
}
