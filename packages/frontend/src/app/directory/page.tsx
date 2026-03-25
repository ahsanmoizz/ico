"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import FilterSidebar from "../../components/Directory/FilterSidebar";

// Dynamically import the map to prevent window-SSR errors from Leaflet
const MapClient = dynamic(() => import("../../components/Map/MapClient"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-zinc-900 animate-pulse flex items-center justify-center rounded-xl border border-white/10">
      <span className="text-gray-500 font-medium">Loading Interactive Map...</span>
    </div>
  ),
});

export default function DirectoryPage() {
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] w-full">
      {/* Sidebar Filters */}
      <FilterSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 gap-6 h-[calc(100vh-64px)] overflow-y-auto w-full">
        <div className="flex justify-between items-end mb-2 flex-shrink-0">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Agent Directory</h1>
            <p className="text-gray-400 mt-1">Discover elite crypto professionals globally.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
              Live Network
            </span>
          </div>
        </div>

        {/* Map Integration */}
        <div className="w-full h-[400px] flex-shrink-0 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl relative z-0">
          <Suspense fallback={<div className="bg-zinc-900 w-full h-full" />}>
            <MapClient />
          </Suspense>
        </div>

        {/* Agents List Grid */}
        <div className="flex-1 min-h-0">
          <h2 className="text-xl font-semibold text-white mb-4">Available Agents (0)</h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {/* AgentCard mapped components will go here */}
            <div className="p-8 text-center bg-zinc-900/50 rounded-xl border border-white/5 col-span-full">
              <p className="text-gray-400">Loading verified agents...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
