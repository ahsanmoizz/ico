"use client";

import { ReactNode } from "react";
import Sidebar from "../../components/Portal/Sidebar";

export default function PortalLayout({ children }: { children: ReactNode }) {
  // Client-side authentication persistence checks shouldn't be strictly necessary 
  // since Next.js middleware blocks `/portal` visually before SSR occurs, 
  // but in a real app we'd fetch the user's Profile Context Provider here.

  return (
    <div className="flex w-full min-h-[calc(100vh-64px)] bg-zinc-950 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Portal Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 relative">
        <div className="absolute top-0 right-0 w-full h-96 bg-gradient-to-bl from-indigo-500/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
