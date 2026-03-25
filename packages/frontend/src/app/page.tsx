import Link from "next/link";
import { ArrowRight, Map, ShieldCheck, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] w-full">
      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden py-24 sm:py-32">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600/20 blur-[100px] rounded-full" />
          <div className="absolute top-40 -left-40 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 text-sm text-gray-300">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            V1.0 Directory Live globally
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-8 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400">
            Discover Verified <br className="hidden sm:block" />
            DAILY Agents
          </h1>
          
          <p className="mt-4 text-xl sm:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light">
            Connect directly with verified cryptocurrency professionals in your city. Safe, compliant, and transparent.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/directory"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-indigo-600 rounded-full overflow-hidden transition-all hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-black"
            >
              <span>Browse Directory</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            
            <Link
              href="/map"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white border border-white/10 bg-white/5 backdrop-blur-md rounded-full transition-all hover:bg-white/10 hover:border-white/20"
            >
              <Map className="w-4 h-4 text-gray-300" />
              <span>View Interactive Map</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="border-t border-white/10 bg-zinc-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-4 border border-blue-500/20">
                <ShieldCheck className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Double Verified</h3>
              <p className="text-gray-400 text-sm">Every agent undergoes strict document and live video verification.</p>
            </div>
            
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-4 border border-indigo-500/20">
                <Map className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Global Reach</h3>
              <p className="text-gray-400 text-sm">Find localized expertise across countries, states, and specific areas.</p>
            </div>
            
            <div className="flex flex-col items-center pt-8 md:pt-0">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-4 border border-emerald-500/20">
                <Users className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Direct Messaging</h3>
              <p className="text-gray-400 text-sm">Securely message agents instantly with OTP email verification.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
