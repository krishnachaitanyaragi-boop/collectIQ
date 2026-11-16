"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { AIReminder, ReminderLevel } from "@/types";
import { 
  Bot, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Send, 
  Check, 
  X, 
  Edit3, 
  Eye, 
  Sliders, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight,
  Flame,
  MessageSquare,
  Mail,
  Zap,
  CornerDownRight,
  UserCheck
} from "lucide-react";

export function AiCollectionsPage() {
  const { 
    reminders, 
    approveReminder, 
    rejectReminder, 
    sendReminder, 
    updateReminderContent,
    agentStatus, 
    setAgentStatus,
    kpis,
    addToast
  } = useApp();

  const [selectedReminderId, setSelectedReminderId] = useState<string>(reminders[0]?.id || "");
  const selectedReminder = reminders.find((r) => r.id === selectedReminderId) || reminders[0];

  const [activeTone, setActiveTone] = useState<ReminderLevel>(
    selectedReminder?.reminderLevel || "friendly"
  );
  const [isEditing, setIsEditing] = useState(false);
  const [editableSubject, setEditableSubject] = useState(selectedReminder?.subject || "");
  const [editableBody, setEditableBody] = useState(selectedReminder?.body || "");

  const handleSelectReminder = (rem: AIReminder) => {
    setSelectedReminderId(rem.id);
    setActiveTone(rem.reminderLevel);
    setEditableSubject(rem.subject);
    setEditableBody(rem.body);
    setIsEditing(false);
  };

  const handleToneChange = (tone: ReminderLevel) => {
    setActiveTone(tone);
    if (!selectedReminder) return;

    if (tone === "friendly") {
      setEditableSubject(selectedReminder.toneVariations.friendly.subject);
      setEditableBody(selectedReminder.toneVariations.friendly.body);
    } else if (tone === "professional") {
      setEditableSubject(selectedReminder.toneVariations.professional.subject);
      setEditableBody(selectedReminder.toneVariations.professional.body);
    } else if (tone === "firm" || tone === "escalation") {
      setEditableSubject(selectedReminder.toneVariations.firm.subject);
      setEditableBody(selectedReminder.toneVariations.firm.body);
    }
  };

  const handleSaveEdit = () => {
    if (!selectedReminder) return;
    updateReminderContent(selectedReminder.id, editableSubject, editableBody, activeTone);
    setIsEditing(false);
  };

  const handleApprove = () => {
    if (!selectedReminder) return;
    approveReminder(selectedReminder.id);
  };

  const handleSend = () => {
    if (!selectedReminder) return;
    sendReminder(selectedReminder.id);
  };

  const handleReject = () => {
    if (!selectedReminder) return;
    rejectReminder(selectedReminder.id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Agent Mode Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              AI Collections Command Center
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#22D3EE]" />
              Gemini 1.5 Pro Engine
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Supervised collection intelligence: human-in-the-loop validation with adaptive tone calibration.
          </p>
        </div>

        {/* Autonomous Mode Toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#111625] border border-[#252D40] text-sm">
            <span className="text-[#9299AD] pl-2 font-semibold">Agent Mode:</span>
            <button
              onClick={() => {
                setAgentStatus("Active");
                addToast("Mode Updated", "Supervised Autopilot active. Finance approval required.");
              }}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                agentStatus === "Active"
                  ? "bg-[#8B5CF6] text-white shadow-glow-violet"
                  : "text-[#9299AD] hover:text-[#F8FAFC]"
              }`}
            >
              Supervised Autopilot
            </button>
            <button
              onClick={() => {
                setAgentStatus("Paused");
                addToast("Agent Paused", "Automated drafts on hold.", "warning");
              }}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                agentStatus === "Paused"
                  ? "bg-[#FB7185] text-white"
                  : "text-[#9299AD] hover:text-[#F8FAFC]"
              }`}
            >
              Paused
            </button>
          </div>
        </div>
      </div>

      {/* Telemetry Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs text-[#9299AD] uppercase font-bold">14-Day Recovery Rate</span>
          <div className="text-2xl font-extrabold font-mono text-[#34D399] mt-1.5">
            89.2%
          </div>
          <span className="text-xs text-[#9299AD] mt-1 block">+14% vs manual email outreach</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs text-[#9299AD] uppercase font-bold">AI Influenced Collections</span>
          <div className="text-2xl font-extrabold font-mono text-[#22D3EE] mt-1.5">
            ₹18,20,000
          </div>
          <span className="text-xs text-[#9299AD] mt-1 block">18 invoices settled on first nudge</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs text-[#9299AD] uppercase font-bold">Pending Approval Queue</span>
          <div className="text-2xl font-extrabold font-mono text-[#FB7185] mt-1.5">
            {kpis.pendingApprovals} Drafts
          </div>
          <span className="text-xs text-[#9299AD] mt-1 block">Zero messages sent without sign-off</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#111625] border border-[#252D40]">
          <span className="text-xs text-[#9299AD] uppercase font-bold">Mean Response Latency</span>
          <div className="text-2xl font-extrabold font-mono text-[#A78BFA] mt-1.5">
            4.2x Faster
          </div>
          <span className="text-xs text-[#9299AD] mt-1 block">Average client reply within 36 hours</span>
        </div>
      </div>

      {/* Main Interactive Workstation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Pending Recommendations Queue (5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Bot className="w-5 h-5 text-[#8B5CF6]" />
                <h3 className="text-base font-bold text-[#F8FAFC]">AI Draft Queue</h3>
              </div>
              <span className="text-xs font-mono font-semibold text-[#9299AD]">
                {reminders.length} Generated
              </span>
            </div>

            <div className="space-y-3 max-h-[580px] overflow-y-auto pr-1">
              {reminders.map((rem) => {
                const isSelected = selectedReminder?.id === rem.id;
                const isApproved = rem.status === "approved";
                const isSent = rem.status === "sent";
                const isRejected = rem.status === "rejected";

                return (
                  <div
                    key={rem.id}
                    onClick={() => handleSelectReminder(rem)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#151C2D] border-[#8B5CF6] shadow-glow-violet"
                        : "bg-[#0B0F19]/70 border-[#252D40] hover:bg-[#151C2D]/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#F8FAFC]">{rem.clientName}</h4>
                          <span
                            className={`text-xs px-2 py-0.5 rounded font-mono font-bold ${
                              rem.reminderLevel === "firm" || rem.reminderLevel === "escalation"
                                ? "bg-[#FB7185]/20 text-[#FB7185]"
                                : rem.reminderLevel === "professional"
                                ? "bg-[#22D3EE]/20 text-[#22D3EE]"
                                : "bg-[#34D399]/20 text-[#34D399]"
                            }`}
                          >
                            {rem.reminderLevel}
                          </span>
                        </div>
                        <div className="text-xs text-[#9299AD] mt-1 font-medium">
                          Invoice: <span className="text-[#A78BFA] font-mono font-bold">{rem.invoiceNumber}</span> • {formatCurrency(rem.amount)}
                        </div>
                      </div>

                      <span
                        className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase shrink-0 ${
                          isSent
                            ? "bg-[#34D399]/20 text-[#34D399]"
                            : isApproved
                            ? "bg-[#22D3EE]/20 text-[#22D3EE]"
                            : isRejected
                            ? "bg-[#64748B]/20 text-[#9299AD]"
                            : "bg-[#FBBF24]/20 text-[#FBBF24]"
                        }`}
                      >
                        {isSent ? "Sent" : isApproved ? "Approved" : isRejected ? "Dismissed" : "Review"}
                      </span>
                    </div>

                    <p className="text-xs text-[#9299AD] line-clamp-1 mt-2.5">
                      {rem.subject}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-[#1E2638] flex items-center justify-between text-xs text-[#64748B]">
                      <span>AI Confidence: <strong className="text-[#22D3EE] font-bold">{rem.aiConfidence}%</strong></span>
                      <span className="font-mono font-bold">Overdue: +{rem.daysOverdue}d</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Signature Reminder Studio with 3 Tone Levels & Actions (7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          {selectedReminder ? (
            <div className="space-y-5">
              {/* Draft Target Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#252D40]">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold text-[#F8FAFC]">
                      {selectedReminder.clientName}
                    </h3>
                    <span className="text-sm font-mono font-bold text-[#A78BFA]">
                      ({selectedReminder.invoiceNumber})
                    </span>
                  </div>
                  <div className="text-xs text-[#9299AD] mt-1">
                    Recipient: <strong className="text-[#F8FAFC]">{selectedReminder.recipientEmail}</strong> • Balance: <strong className="text-[#FB7185] font-mono text-sm">{formatCurrency(selectedReminder.amount)}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-xs text-[#9299AD] font-medium">Status:</span>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-bold uppercase ${
                      selectedReminder.status === "sent"
                        ? "bg-[#34D399]/20 text-[#34D399]"
                        : selectedReminder.status === "approved"
                        ? "bg-[#22D3EE]/20 text-[#22D3EE]"
                        : "bg-[#FBBF24]/20 text-[#FBBF24]"
                    }`}
                  >
                    {selectedReminder.status === "pending_approval"
                      ? "Human Approval Required"
                      : selectedReminder.status}
                  </span>
                </div>
              </div>

              {/* Signature Concept: Three Tone Levels Selector */}
              <div>
                <label className="block text-xs font-bold text-[#F8FAFC] uppercase tracking-wider mb-2.5">
                  Select AI Generated Tone (3 Tone Variations)
                </label>
                <div className="grid grid-cols-3 gap-2.5 p-1.5 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                  {/* Friendly */}
                  <button
                    type="button"
                    onClick={() => handleToneChange("friendly")}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-bold transition-all ${
                      activeTone === "friendly"
                        ? "bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/50 shadow-sm"
                        : "text-[#9299AD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
                    <span>1. Friendly</span>
                  </button>

                  {/* Professional */}
                  <button
                    type="button"
                    onClick={() => handleToneChange("professional")}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-bold transition-all ${
                      activeTone === "professional"
                        ? "bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/50 shadow-sm"
                        : "text-[#9299AD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]" />
                    <span>2. Professional</span>
                  </button>

                  {/* Firm Overdue */}
                  <button
                    type="button"
                    onClick={() => handleToneChange("firm")}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-bold transition-all ${
                      activeTone === "firm" || activeTone === "escalation"
                        ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/50 shadow-sm"
                        : "text-[#9299AD] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]" />
                    <span>3. Firm Notice</span>
                  </button>
                </div>
              </div>

              {/* Message Subject Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-[#9299AD] uppercase">
                    Subject Line
                  </span>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-xs text-[#22D3EE] hover:underline font-bold flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Content</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSaveEdit}
                      className="text-xs text-[#34D399] font-bold hover:underline"
                    >
                      Save Changes
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <input
                    type="text"
                    value={editableSubject}
                    onChange={(e) => setEditableSubject(e.target.value)}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#8B5CF6]"
                  />
                ) : (
                  <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#252D40] text-sm font-bold text-[#F8FAFC]">
                    {editableSubject}
                  </div>
                )}
              </div>

              {/* Message Body Field */}
              <div>
                <span className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                  Draft Body Preview
                </span>

                {isEditing ? (
                  <textarea
                    rows={8}
                    value={editableBody}
                    onChange={(e) => setEditableBody(e.target.value)}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl p-4 text-sm text-[#F8FAFC] font-sans leading-relaxed focus:outline-none focus:border-[#8B5CF6] resize-none"
                  />
                ) : (
                  <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#252D40] text-sm text-[#F8FAFC] leading-relaxed whitespace-pre-wrap font-sans min-h-[180px]">
                    {editableBody}
                  </div>
                )}
              </div>

              {/* Action Buttons: Human Approval & Sending */}
              <div className="pt-4 border-t border-[#252D40] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleReject}
                  className="px-4 py-2.5 rounded-xl bg-[#151C2D] hover:bg-[#1E2638] text-[#FB7185] border border-[#FB7185]/30 text-sm font-bold transition-colors flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  <span>Reject Draft</span>
                </button>

                <div className="flex items-center gap-3">
                  {selectedReminder.status === "pending_approval" && (
                    <button
                      type="button"
                      onClick={handleApprove}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] text-[#080B14] text-sm font-extrabold shadow-lg shadow-cyan-950/40 transition-all flex items-center gap-2 active:scale-95"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve Reminder</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleSend}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-bold shadow-glow-violet transition-all flex items-center gap-2 active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Resend</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-sm text-[#9299AD]">
              Select a reminder from the queue to review and calibrate.
            </div>
          )}
        </div>
      </div>

      {/* Escalation Timeline Component */}
      <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">Standard Escalation Timeline</h3>
            <p className="text-xs text-[#9299AD] mt-0.5">
              Configured progressive collection stages based on aging milestones.
            </p>
          </div>
          <span className="text-xs font-bold text-[#22D3EE]">Governed by Automation Rules</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#34D399]/40 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#34D399]">Stage 1: Pre-Due</span>
            <div className="text-sm font-bold text-[#F8FAFC]">3 Days Before Due Date</div>
            <p className="text-xs text-[#9299AD] leading-relaxed">
              Friendly courtesy notification with payment link and invoice copy.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#22D3EE]/40 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#22D3EE]">Stage 2: Milestone</span>
            <div className="text-sm font-bold text-[#F8FAFC]">On Due Date</div>
            <p className="text-xs text-[#9299AD] leading-relaxed">
              Professional reminder confirming settlement processing schedule.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#FBBF24]/40 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FBBF24]">Stage 3: First Overdue</span>
            <div className="text-sm font-bold text-[#F8FAFC]">7 Days Overdue</div>
            <p className="text-xs text-[#9299AD] leading-relaxed">
              Account statement follow-up requesting disbursement reference or delay reason.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0B0F19] border border-[#FB7185]/40 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FB7185]">Stage 4: Delinquency</span>
            <div className="text-sm font-bold text-[#F8FAFC]">21+ Days Overdue</div>
            <p className="text-xs text-[#9299AD] leading-relaxed">
              Firm overdue escalation; supervisor outreach and credit risk flag.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
