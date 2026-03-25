import { notFound } from "next/navigation";
import { Building, MapPin, Phone, Mail, Globe, Calendar, User, Wallet } from "lucide-react";
import PrivacyShield from "../../../components/Profile/PrivacyShield";
import VisitorMessageForm from "../../../components/Forms/VisitorMessageForm";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AgentProfilePage({ params }: PageProps) {
  const { id } = await params;
  
  // MOCK DATA: In production, fetch `GET /api/public/agents/${id}`
  const agent = {
    id,
    type: "individual",
    name: "Alex Sterling",
    location: "London, United Kingdom",
    country: "United Kingdom",
    state: "London",
    joiningDate: "2024-01-15T00:00:00Z",
    isOnline: true,
    dailyBalance: 145000,
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    privacySettings: {
      showEmail: false,
      showPhone: true,
      showAddress: false,
    },
    contact: {
      phone: "+44 7700 900077",
      email: "alex@sterling.crypto",
      office: "1 Canada Square, Canary Wharf, London",
    }
  };

  if (!agent) notFound();

  return (
    <div className="min-h-[calc(100vh-64px)] w-full py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <Link href="/directory" className="hover:text-white transition-colors">Directory</Link>
          <span>/</span>
          <span className="text-gray-300">{agent.country}</span>
          <span>/</span>
          <span className="text-gray-300">{agent.state}</span>
          <span>/</span>
          <span className="text-white font-medium">{agent.name}</span>
        </nav>

        {/* Profile Header Block */}
        <div className="bg-zinc-950 border border-white/10 rounded-3xl p-8 mb-8 relative overflow-hidden backdrop-blur-xl">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
          
          <div className="relative flex flex-col md:flex-row gap-8 items-start md:items-center">
            
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-zinc-950 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 flex items-center justify-center ring-2 ring-white/10 shadow-2xl">
                {agent.type === "company" ? (
                  <Building className="w-12 h-12 text-indigo-400" />
                ) : (
                  <User className="w-12 h-12 text-blue-400" />
                )}
              </div>
              <span className={`absolute bottom-2 right-2 w-6 h-6 rounded-full border-4 border-zinc-950 ${agent.isOnline ? 'bg-emerald-500' : 'bg-gray-500'} shadow-[0_0_15px_rgba(16,185,129,0.5)]`} />
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none mb-2">
                    {agent.name}
                  </h1>
                  <div className="flex items-center gap-4 text-gray-400">
                    <span className="capitalize text-indigo-400 font-medium tracking-wide text-sm border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 rounded-full">
                      {agent.type} Agent
                    </span>
                    <div className="flex items-center gap-1.5 text-sm">
                      <MapPin className="w-4 h-4" />
                      {agent.location}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-1 p-4 bg-black/40 rounded-xl border border-white/5">
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Wallet className="w-3.5 h-3.5" />
                    Verified Balance
                  </span>
                  <div className="text-2xl font-mono text-emerald-400 font-bold">
                    {agent.dailyBalance.toLocaleString()} <span className="text-sm font-sans text-emerald-600">DLY</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Info Panel) */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Contact Card */}
            <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase border-b border-white/10 pb-2">Direct Contact</h3>
              
              <ul className="space-y-4">
                <li>
                  <PrivacyShield isVisible={agent.privacySettings.showPhone} fallbackText="Phone Hidden" icon={<Phone />}>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-mono text-sm">{agent.contact.phone}</span>
                    </div>
                  </PrivacyShield>
                </li>
                
                <li>
                  <PrivacyShield isVisible={agent.privacySettings.showEmail} fallbackText="Email Hidden" icon={<Mail />}>
                    <div className="flex items-center gap-3 text-gray-300">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="text-sm">{agent.contact.email}</span>
                    </div>
                  </PrivacyShield>
                </li>
                
                <li>
                  <PrivacyShield isVisible={agent.privacySettings.showAddress} fallbackText="Office Address Hidden" icon={<Globe />}>
                    <div className="flex items-start gap-3 text-gray-300">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Building className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="text-sm leading-snug">{agent.contact.office}</span>
                    </div>
                  </PrivacyShield>
                </li>
              </ul>
            </div>

            {/* Verification Metadata */}
            <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase border-b border-white/10 pb-2">Network Status</h3>
              
              <ul className="space-y-4">
                <li className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Joined Network</span>
                  <span className="text-gray-300 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    {new Date(agent.joiningDate).toLocaleDateString()}
                  </span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Document Verification</span>
                  <span className="text-emerald-400 tracking-wide font-semibold text-xs py-1 px-2 bg-emerald-500/10 rounded">PASSED</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Live Video Check</span>
                  <span className="text-emerald-400 tracking-wide font-semibold text-xs py-1 px-2 bg-emerald-500/10 rounded">PASSED</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column (Message Form) */}
          <div className="lg:col-span-2">
            <VisitorMessageForm agentId={id} />
            
            <div className="mt-8 bg-blue-500/5 border border-blue-500/10 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-blue-400 font-semibold mb-2">Safe Trading Guidelines</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Always verify the agent's on-chain balance and status before engaging in transactions. The DAILY network does not participate in or insure direct peer-to-peer exchanges. Never share your private keys or seed phrases with an agent under any circumstance.
              </p>
              <Link href="/resources/guidelines" className="text-sm text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-500/30">
                Read our full safety & compliance guidelines
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
