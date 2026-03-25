import Link from "next/link";
import { ArrowRight, Building, MapPin, User, Wallet } from "lucide-react";

interface AgentCardProps {
  id: string;
  name: string;
  type: "individual" | "company";
  location: string;
  dailyBalance: number;
  isOnline: boolean;
  avatarUrl?: string;
}

export default function AgentCard({
  id,
  name,
  type,
  location,
  dailyBalance,
  isOnline,
  avatarUrl,
}: AgentCardProps) {
  return (
    <div className="group flex flex-col justify-between bg-zinc-950/80 backdrop-blur-md rounded-2xl border border-white/10 p-5 hover:border-indigo-500/50 hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)] transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-row gap-4 items-center">
          <div className="relative">
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className="w-14 h-14 rounded-full object-cover ring-2 ring-white/5" />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-white/10 flex items-center justify-center">
                {type === "company" ? (
                  <Building className="w-6 h-6 text-indigo-400" />
                ) : (
                  <User className="w-6 h-6 text-blue-400" />
                )}
              </div>
            )}
            {/* Status Indicator */}
            <span
              className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-zinc-950 ${
                isOnline ? "bg-emerald-500" : "bg-gray-500"
              }`}
            />
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
              {name}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-400">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location}</span>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-gray-300 font-medium capitalize">
          {type}
        </div>
      </div>

      <div className="border-t border-white/5 pt-4 mt-2 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">On-Chain Balance</span>
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span className="text-white font-mono font-medium">{dailyBalance.toLocaleString()} DLY</span>
          </div>
        </div>

        <Link
          href={`/agents/${id}`}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition-transform group-hover:scale-110 shadow-lg shadow-indigo-500/20"
        >
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
