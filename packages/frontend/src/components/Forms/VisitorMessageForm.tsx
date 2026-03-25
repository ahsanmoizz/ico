"use client";

import { useState } from "react";
import { Mail, ShieldCheck, Send, CheckCircle2 } from "lucide-react";

interface VisitorMessageFormProps {
  agentId: string;
}

export default function VisitorMessageForm({ agentId }: VisitorMessageFormProps) {
  const [step, setStep] = useState<"compose" | "verify" | "success">("compose");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const requestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    setIsLoading(true);
    
    // TODO: Wire to POST /api/public/messages/request-otp
    await new Promise((resolve) => setTimeout(resolve, 800)); // Mock API delay
    
    setIsLoading(false);
    setStep("verify");
  };

  const submitMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);

    // TODO: Wire to POST /api/public/messages/send
    await new Promise((resolve) => setTimeout(resolve, 800)); // Mock API delay

    setIsLoading(false);
    setStep("success");
  };

  if (step === "success") {
    return (
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8 text-center flex flex-col items-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Message Sent Securely</h3>
        <p className="text-emerald-200/70 text-sm max-w-sm">
          The agent has been notified via their internal portal. They will reply to {email}.
        </p>
        <button
          onClick={() => {
            setMessage("");
            setStep("compose");
          }}
          className="mt-6 px-6 py-2 bg-zinc-900 border border-white/10 text-white rounded-lg hover:bg-zinc-800 transition-colors text-sm font-medium"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <Mail className="w-32 h-32" />
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          Contact Agent
          {step === "verify" && <ShieldCheck className="w-5 h-5 text-indigo-400" />}
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          {step === "compose"
            ? "Send a direct, encrypted message. Your email requires a one-time passcode verification."
            : `We sent a code to ${email}. Enter it to deliver your message.`}
        </p>

        {step === "compose" ? (
          <form onSubmit={requestOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Your Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="investor@example.com"
                className="w-full bg-zinc-900 border border-white/10 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Message Content</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="I'm looking to structure a compliance..."
                className="w-full bg-zinc-900 border border-white/10 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !email || !message}
              className="w-full bg-indigo-600 text-white font-medium py-3 rounded-xl hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isLoading ? "Requesting OTP..." : "Get Verification Code"}
              {!isLoading && <ShieldCheck className="w-4 h-4" />}
            </button>
          </form>
        ) : (
          <form onSubmit={submitMessage} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">6-Digit Passcode</label>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="w-full bg-zinc-900 border border-indigo-500/30 rounded-lg py-3 px-4 text-white text-center text-lg tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep("compose")}
                className="flex-1 bg-zinc-900 border border-white/10 text-white font-medium py-3 rounded-xl hover:bg-zinc-800 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isLoading || otp.length < 6}
                className="flex-shrink-0 w-2/3 bg-indigo-600 text-white font-medium py-3 rounded-xl hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {isLoading ? "Verifying..." : "Deliver Message"}
                {!isLoading && <Send className="w-4 h-4" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
