"use client";

import { Search, Filter, MapPin } from "lucide-react";

export default function FilterSidebar() {
  return (
    <aside className="w-full md:w-80 flex-shrink-0 bg-zinc-950/80 backdrop-blur-xl border-r border-white/10 md:h-[calc(100vh-64px)] overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <Filter className="w-5 h-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">Refine Search</h2>
        </div>

        <form className="space-y-6">
          {/* Search Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Keyword Search</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Name or specialty..."
                className="w-full bg-zinc-900 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <hr className="border-white/10" />

          {/* Location Filters */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <label className="text-sm font-medium text-gray-300">Geographic Location</label>
            </div>
            
            <div className="space-y-3">
              <select className="w-full bg-zinc-900 border border-white/10 rounded-lg py-2.5 px-4 text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:bg-zinc-800 transition-colors appearance-none">
                <option value="">Any Country</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="AE">United Arab Emirates</option>
              </select>

              <select className="w-full bg-zinc-900 border border-white/10 rounded-lg py-2.5 px-4 text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:bg-zinc-800 transition-colors appearance-none">
                <option value="">Any State / Region</option>
              </select>

              <select className="w-full bg-zinc-900 border border-white/10 rounded-lg py-2.5 px-4 text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:bg-zinc-800 transition-colors appearance-none">
                <option value="">Any City</option>
              </select>
            </div>
          </div>

          <hr className="border-white/10" />

          {/* Type Filter */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-400">Agent Type</label>
            <div className="flex justify-between gap-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input type="radio" name="type" value="all" defaultChecked className="peer sr-only" />
                  <div className="w-4 h-4 rounded-full border border-gray-600 peer-checked:border-indigo-500 peer-checked:bg-indigo-500 transition-all"></div>
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">All</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input type="radio" name="type" value="individual" className="peer sr-only" />
                  <div className="w-4 h-4 rounded-full border border-gray-600 peer-checked:border-indigo-500 peer-checked:bg-indigo-500 transition-all"></div>
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Individuals</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input type="radio" name="type" value="company" className="peer sr-only" />
                  <div className="w-4 h-4 rounded-full border border-gray-600 peer-checked:border-indigo-500 peer-checked:bg-indigo-500 transition-all"></div>
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Companies</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-gray-200 transition-colors mt-8"
          >
            Apply Filters
          </button>
        </form>
      </div>
    </aside>
  );
}
