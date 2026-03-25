"use client"

import { ReactNode } from "react";
import { EyeOff } from "lucide-react";

interface PrivacyShieldProps {
  isVisible: boolean;
  fallbackText?: string;
  children: ReactNode;
  icon?: ReactNode;
}

export default function PrivacyShield({
  isVisible,
  fallbackText = "Hidden by agent privacy settings",
  children,
  icon,
}: PrivacyShieldProps) {
  if (isVisible) {
    return <>{children}</>;
  }

  return (
    <div className="flex items-center gap-2 p-3 bg-zinc-900/50 border border-white/5 rounded-lg text-gray-500">
      <EyeOff className="w-4 h-4" />
      <span className="text-sm font-medium italic">{fallbackText}</span>
      {icon && <div className="ml-auto opacity-30">{icon}</div>}
    </div>
  );
}
