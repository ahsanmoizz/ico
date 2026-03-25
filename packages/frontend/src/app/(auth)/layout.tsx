"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-64px)] w-full flex bg-zinc-950 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl opacity-50 mix-blend-screen" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-50 mix-blend-screen" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-6 md:p-12 items-center min-h-[calc(100vh-64px)]">
        
        {/* Marketing/Information Pane */}
        <div className="hidden lg:flex flex-col justify-center">
          <div className="space-y-6 max-w-lg">
             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
               <ShieldCheck className="w-4 h-4" />
               Authorized Portal
             </div>
             
             <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
               Manage your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500">Global Agency</span> practice securely.
             </h1>
             
             <p className="text-gray-400 text-lg">
               Join the most trusted geographical syndicate. Execute compliance workflows, communicate with localized leads, and assert your cryptographic on-chain footprint.
             </p>

             <div className="pt-8 border-t border-white/5 flex gap-8 text-sm">
               <div className="flex flex-col font-mono text-gray-500">
                 <span className="text-indigo-400 text-2xl font-bold font-sans">99.9%</span>
                 Uptime SLA
               </div>
               <div className="flex flex-col font-mono text-gray-500">
                 <span className="text-indigo-400 text-2xl font-bold font-sans">E2EE</span>
                 Data Protocols
               </div>
             </div>
          </div>
        </div>

        {/* Dynamic Form Pane Placeholder */}
        <div className="w-full max-w-md mx-auto relative">
           <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
           <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
           <div className="absolute inset-y-0 -left-px w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
           <div className="absolute inset-y-0 -right-px w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
           
           <div className="bg-zinc-900/40 backdrop-blur-2xl rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
             {children}
           </div>
        </div>

      </div>
    </div>
  );
}
