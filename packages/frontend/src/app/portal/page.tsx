"use client";

import { Activity, Clock, ShieldCheck, MailOpen } from "lucide-react";
import Link from "next/link";

export default function PortalDashboard() {
  // MOCK: This would typically fetch from `GET /api/agents/me`
  const agentStatus = "pending_pre_approval";

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-500/10 to-blue-500/10 border border-white/5 rounded-3xl p-8 backdrop-blur-xl">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back, Agent</h1>
        <p className="text-gray-400">Manage your localized compliance and direct message streams.</p>
        
        {agentStatus === "pending_pre_approval" && (
          <div className="mt-6 flex items-start gap-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
            <Clock className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-yellow-400 font-semibold mb-1">Awaiting Pre-Approval</h3>
              <p className="text-sm text-yellow-500/70">
                Your Stage 1 registration is currently under review by our super-admins. Once cleared, you will be able to upload your KYC documents.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-950/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-400 mb-4">
            <ShieldCheck className="w-5 h-5 text-indigo-400" />
            <span className="font-semibold text-sm">Verification Status</span>
          </div>
          <div className="text-2xl font-bold text-white">Stage 1</div>
        </div>

        <div className="bg-zinc-950/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-400 mb-4">
            <MailOpen className="w-5 h-5 text-blue-400" />
            <span className="font-semibold text-sm">Unread Leads</span>
          </div>
          <div className="text-2xl font-bold text-white">2 <span className="text-sm font-normal text-gray-500 ml-1">Messages</span></div>
        </div>

        <div className="bg-zinc-950/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center gap-3 text-gray-400 mb-4">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-sm">Profile Visibility</span>
          </div>
          <div className="text-2xl font-bold text-gray-500 italic">Offline</div>
        </div>
      </div>

    </div>
  );
}
