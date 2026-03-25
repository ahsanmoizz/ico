"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building, User, Mail, Lock, ArrowRight, Loader2, Key } from "lucide-react";
import { apiClient } from "../../../lib/api/client";

export default function RegisterPage() {
  const router = useRouter();
  const [type, setType] = useState<"individual" | "company">("individual");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Pushing Stage 1 Registration matching Phase 2 Auth schema
      await apiClient.post("/auth/register", {
        type,
        email,
        password,
        name,
      });
      
      setIsSuccess(true);
      setIsLoading(false);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Registration rejected. Please verify your details.");
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Key className="w-8 h-8 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">Application Submitted</h2>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
          Your Stage 1 registration has been securely lodged with the DAILY Admin network. You will receive an email notice when you have passed pre-approval to continue the final compliance steps.
        </p>
        <Link href="/" className="inline-block w-full bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-white font-semibold py-3 rounded-xl transition-all">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Stage 1 Registration</h2>
        <p className="text-gray-400 text-sm">Initiate the compliance screening process to become a listed Agent.</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
          {error}
        </div>
      )}

      {/* Type Selector */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => setType("individual")}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl border font-medium text-sm transition-all
            ${type === "individual" ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-400" : "bg-black/20 border-white/10 text-gray-400 hover:bg-white/5"}`}
        >
          <User className="w-4 h-4" /> Individual
        </button>
        <button
          type="button"
          onClick={() => setType("company")}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl border font-medium text-sm transition-all
            ${type === "company" ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-400" : "bg-black/20 border-white/10 text-gray-400 hover:bg-white/5"}`}
        >
          <Building className="w-4 h-4" /> Company
        </button>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">
            {type === "individual" ? "Full Legal Name" : "Registered Business Name"}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-zinc-950/50 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder={type === "individual" ? "Satoshi Nakamoto" : "Genesis Corp Ltd."}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">Corporate Email Address</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-gray-500" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-950/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="admin@genesis.crypto"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">Desired Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-gray-500" />
            </div>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-950/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="Requires 8+ characters"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !email || !password || !name}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Submit for Pre-Approval
              <ArrowRight className="w-4 h-4 ml-1" />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center border-t border-white/10 pt-6">
        <p className="text-sm text-gray-400">
          Already an agent?{" "}
          <Link href="/login" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
            Login now
          </Link>
        </p>
      </div>
    </div>
  );
}
