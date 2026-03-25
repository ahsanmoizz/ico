"use client";

import MessageList from "../../../components/Portal/MessageList";
import { Info } from "lucide-react";

export default function InboxPage() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Message Inbox</h1>
        <p className="text-gray-400 text-sm max-w-2xl">
          All inbound requests sent by visitors via your localized directory profile are funneled here automatically.
        </p>
      </div>

      <div className="mb-6 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-start gap-4">
        <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-emerald-400 mb-1">Strict E2EE Protection</h4>
          <p className="text-xs text-emerald-300/80 leading-relaxed max-w-4xl">
            Messages require OTP validation from the visitor preventing automated spam attacks against the geographic system. Use the isolated internal notes framework to securely organize your follow-ups without exposing CRM tracks to the client.
          </p>
        </div>
      </div>

      <MessageList />
    </div>
  );
}
