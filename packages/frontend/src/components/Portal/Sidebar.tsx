"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { LayoutDashboard, FileText, Settings, LogOut, Inbox, MailOpen } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove("accessToken");
    router.push("/login");
  };

  const navItems = [
    { name: "Dashboard", href: "/portal", icon: LayoutDashboard },
    { name: "Message Inbox", href: "/portal/inbox", icon: Inbox, badge: "2" }, // Mock badge
    { name: "KYC Documents", href: "/portal/documents", icon: FileText },
    { name: "Profile Settings", href: "/portal/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-zinc-950/80 border-r border-white/10 h-[calc(100vh-64px)] flex flex-col backdrop-blur-xl">
      <div className="p-6 pb-2">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Agent Portal</h2>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
                isActive 
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? "text-indigo-400" : "text-gray-500 group-hover:text-gray-300"}`} />
                <span className="font-medium text-sm">{item.name}</span>
              </div>
              
              {item.badge && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full text-left text-gray-400 hover:bg-white/5 hover:text-red-400 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 text-gray-500" />
          <span className="font-medium text-sm">Secure Logout</span>
        </button>
      </div>
    </aside>
  );
}
