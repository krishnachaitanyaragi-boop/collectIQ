"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Settings, 
  Building2, 
  Bot, 
  Mail, 
  Database, 
  CheckCircle2, 
  ShieldCheck, 
  Save, 
  Sparkles,
  Sliders
} from "lucide-react";

export function SettingsPage() {
  const { activeWorkspace, setActiveWorkspace, addToast } = useApp();

  const [workspaceName, setWorkspaceName] = useState(activeWorkspace.name);
  const [currency, setCurrency] = useState(activeWorkspace.currency);
  const [timezone, setTimezone] = useState(activeWorkspace.timezone);
  const [gstin, setGstin] = useState("29AABCB1234F1Z0");
  const [aiModel, setAiModel] = useState("gemini-1.5-pro");
  const [autonomousThreshold, setAutonomousThreshold] = useState("500000");
  const [approvalEnforced, setApprovalEnforced] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveWorkspace({
      ...activeWorkspace,
      name: workspaceName,
      currency,
      symbol: currency === "INR" ? "₹" : currency === "USD" ? "$" : "€",
      timezone,
    });
    addToast("Settings Saved", "Workspace and AI Agent configuration updated.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Workspace & Agent Settings
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#151C2D] text-[#22D3EE] border border-[#252D40]">
              Tenant Config
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Configure financial jurisdiction parameters, Gemini model policies, and third-party integrations.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-bold shadow-glow-violet transition-all active:scale-95"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-sm">
        {/* Workspace Organization Profile */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] space-y-5">
          <div className="flex items-center gap-3 pb-3 border-b border-[#252D40]">
            <Building2 className="w-5 h-5 text-[#22D3EE]" />
            <h3 className="text-base font-bold text-[#F8FAFC]">Workspace Organization Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Workspace Display Name
              </label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                GSTIN / Corporate Tax ID
              </label>
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-mono font-bold focus:outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Base Operating Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="INR">Indian Rupee (INR — ₹)</option>
                <option value="USD">United States Dollar (USD — $)</option>
                <option value="EUR">Euro (EUR — €)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Reporting Timezone
              </label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST — UTC+5:30)</option>
                <option value="America/New_York (EST)">America/New_York (EST — UTC-5:00)</option>
                <option value="Europe/London (GMT)">Europe/London (GMT — UTC+0:00)</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Agent Configuration */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] space-y-5">
          <div className="flex items-center gap-3 pb-3 border-b border-[#252D40]">
            <Bot className="w-5 h-5 text-[#8B5CF6]" />
            <h3 className="text-base font-bold text-[#F8FAFC]">AI Collections Model & Governance</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Inference Model
              </label>
              <select
                value={aiModel}
                onChange={(e) => setAiModel(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#8B5CF6]"
              >
                <option value="gemini-1.5-pro">Google Gemini 1.5 Pro (High Reasoning & Tone Precision)</option>
                <option value="gemini-1.5-flash">Google Gemini 1.5 Flash (Ultra-Low Latency)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Max Autonomous Sending Threshold (₹)
              </label>
              <input
                type="number"
                value={autonomousThreshold}
                onChange={(e) => setAutonomousThreshold(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-mono font-bold focus:outline-none focus:border-[#8B5CF6]"
              />
              <span className="text-xs text-[#64748B] mt-1.5 block">
                Invoices exceeding this amount unconditionally require Finance Manager sign-off.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#0B0F19] border border-[#252D40]">
            <input
              type="checkbox"
              id="approvalEnforced"
              checked={approvalEnforced}
              onChange={(e) => setApprovalEnforced(e.target.checked)}
              className="w-4 h-4 rounded text-[#8B5CF6] focus:ring-0 cursor-pointer"
            />
            <label htmlFor="approvalEnforced" className="text-sm text-[#F8FAFC] cursor-pointer leading-relaxed">
              <strong>Enforce Human-in-the-Loop Sign-off for All Overdue Notices:</strong> Drafts will wait in the approval queue rather than being dispatched autonomously.
            </label>
          </div>
        </div>

        {/* Integration Services Status */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] space-y-5">
          <div className="flex items-center gap-3 pb-3 border-b border-[#252D40]">
            <Database className="w-5 h-5 text-[#34D399]" />
            <h3 className="text-base font-bold text-[#F8FAFC]">Connected Infrastructure Services</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#252D40] flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-[#F8FAFC]">Supabase PostgreSQL</span>
                <div className="text-xs text-[#9299AD] mt-0.5">Multi-tenant RLS Enabled</div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-[#34D399] font-bold">
                <CheckCircle2 className="w-4 h-4" /> Connected
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#252D40] flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-[#F8FAFC]">Resend Email Relay</span>
                <div className="text-xs text-[#9299AD] mt-0.5">Domain SPF & DKIM Verified</div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-[#34D399] font-bold">
                <CheckCircle2 className="w-4 h-4" /> Active
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#252D40] flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-[#F8FAFC]">Trigger.dev Background</span>
                <div className="text-xs text-[#9299AD] mt-0.5">60-Min Polling Cron</div>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-[#34D399] font-bold">
                <CheckCircle2 className="w-4 h-4" /> Healthy
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
