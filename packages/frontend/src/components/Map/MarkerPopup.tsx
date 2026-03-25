import Link from "next/link";
import { ArrowRight, Building, MapPin, User, Wallet } from "lucide-react";

interface Agent {
  id: string;
  name: string;
  location: string;
  type: "individual" | "company";
  dailyBalance: number;
  avatarUrl?: string;
}

export default function MarkerPopup({ agent }: { agent: Agent }) {
  return (
    <div className="flex flex-col gap-3 min-w-[200px]">
      <div className="flex items-center gap-3">
        {agent.avatarUrl ? (
          <img src={agent.avatarUrl} alt={agent.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 flex items-center justify-center">
            {agent.type === "company" ? (
              <Building className="w-5 h-5 text-indigo-500" />
            ) : (
              <User className="w-5 h-5 text-blue-500" />
            )}
          </div>
        )}
        
        <div>
          <h4 className="font-bold text-gray-900 leading-tight m-0 p-0 text-base">{agent.name}</h4>
          <span className="text-xs text-indigo-600 font-medium capitalize mt-0.5 block">{agent.type}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
        <MapPin className="w-3.5 h-3.5" />
        <span>{agent.location}</span>
      </div>

      <div className="flex items-center justify-between mt-2 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5 text-emerald-600 font-mono font-medium text-sm">
          <Wallet className="w-4 h-4" />
          {agent.dailyBalance.toLocaleString()} DLY
        </div>
        
        <Link
          href={`/agents/${agent.id}`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
