"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { CollectionRule, ReminderLevel } from "@/types";
import { 
  Sliders, 
  Plus, 
  Check, 
  X, 
  Edit3, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  AlertTriangle,
  PlayCircle,
  ToggleLeft,
  ToggleRight
} from "lucide-react";

export function AutomationRulesPage() {
  const { rules, toggleRule, saveRule, addToast } = useApp();

  const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [daysOffset, setDaysOffset] = useState<number>(3);
  const [offsetBasis, setOffsetBasis] = useState<"before_due" | "after_due" | "on_due">("before_due");
  const [reminderLevel, setReminderLevel] = useState<ReminderLevel>("friendly");
  const [approvalRequired, setApprovalRequired] = useState(true);

  const handleOpenCreate = () => {
    setEditingRuleId(null);
    setName("");
    setDescription("");
    setDaysOffset(3);
    setOffsetBasis("before_due");
    setReminderLevel("friendly");
    setApprovalRequired(true);
    setIsRuleModalOpen(true);
  };

  const handleOpenEdit = (rule: CollectionRule) => {
    setEditingRuleId(rule.id);
    setName(rule.name);
    setDescription(rule.description);
    setDaysOffset(rule.daysOffset);
    setOffsetBasis(rule.offsetBasis);
    setReminderLevel(rule.reminderLevel);
    setApprovalRequired(rule.approvalRequired);
    setIsRuleModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    saveRule({
      id: editingRuleId || undefined,
      name,
      description,
      daysOffset: Number(daysOffset),
      offsetBasis,
      reminderLevel,
      approvalRequired,
    });

    setIsRuleModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Automation Rules & Collection Policies
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30">
              Trigger.dev Cron Active
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Configure automated evaluation triggers, reminder schedules, and finance team approval gates.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-bold shadow-glow-violet transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Automation Rule</span>
        </button>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {rules.map((rule) => {
          return (
            <div
              key={rule.id}
              className={`p-6 rounded-2xl border transition-all ${
                rule.enabled
                  ? "bg-[#111625] border-[#252D40] hover:border-[#8B5CF6]/40"
                  : "bg-[#0B0F19]/60 border-[#1E2638] opacity-75"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    onClick={() => toggleRule(rule.id)}
                    className="cursor-pointer mt-1"
                    title={rule.enabled ? "Disable Rule" : "Enable Rule"}
                  >
                    {rule.enabled ? (
                      <div className="w-12 h-7 bg-[#8B5CF6] rounded-full p-1 transition-colors flex items-center justify-end shadow-glow-violet">
                        <div className="w-5 h-5 bg-white rounded-full shadow-md" />
                      </div>
                    ) : (
                      <div className="w-12 h-7 bg-[#252D40] rounded-full p-1 transition-colors flex items-center justify-start">
                        <div className="w-5 h-5 bg-[#64748B] rounded-full shadow-md" />
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-base font-bold text-[#F8FAFC]">{rule.name}</h3>
                      <span
                        className={`text-xs px-2.5 py-0.5 rounded font-mono font-bold uppercase ${
                          rule.reminderLevel === "firm" || rule.reminderLevel === "escalation"
                            ? "bg-[#FB7185]/20 text-[#FB7185]"
                            : rule.reminderLevel === "professional"
                            ? "bg-[#22D3EE]/20 text-[#22D3EE]"
                            : "bg-[#34D399]/20 text-[#34D399]"
                        }`}
                      >
                        {rule.reminderLevel} tone
                      </span>
                      {rule.approvalRequired ? (
                        <span className="text-xs px-2.5 py-0.5 rounded bg-[#FBBF24]/20 text-[#FBBF24] font-bold border border-[#FBBF24]/30">
                          Sign-off Required
                        </span>
                      ) : (
                        <span className="text-xs px-2.5 py-0.5 rounded bg-[#34D399]/20 text-[#34D399] font-bold border border-[#34D399]/30">
                          Autonomous
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">{rule.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 self-end sm:self-auto">
                  <div className="text-right">
                    <span className="text-[#9299AD] block text-xs uppercase font-bold">Executions</span>
                    <span className="font-mono font-extrabold text-sm text-[#F8FAFC]">{rule.executionsCount} runs</span>
                  </div>

                  <button
                    onClick={() => handleOpenEdit(rule)}
                    className="p-2.5 rounded-xl bg-[#151C2D] hover:bg-[#1E2638] text-[#9299AD] hover:text-[#F8FAFC] border border-[#252D40] transition-colors"
                    title="Edit Rule Parameters"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#1E2638] flex flex-wrap items-center justify-between text-xs text-[#64748B] gap-2">
                <span className="flex items-center gap-2 font-medium">
                  <Clock className="w-4 h-4 text-[#22D3EE]" />
                  Timing Offset: {rule.daysOffset} days ({rule.offsetBasis.replace("_", " ")})
                </span>
                <span>Last evaluated: {rule.lastTriggered || "Today, 09:00 AM"}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Execution History Table */}
      <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">Trigger Execution History</h3>
            <p className="text-xs text-[#9299AD] mt-0.5">
              Audit trail of background rule worker runs across all eligible invoices.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[#34D399]">Scheduler: Every 60m</span>
        </div>

        <div className="border border-[#252D40] rounded-xl overflow-x-auto bg-[#0B0F19]">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Rule Name</th>
                <th className="py-3 px-4">Invoices Scanned</th>
                <th className="py-3 px-4">Reminders Generated</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60 text-sm">
              <tr className="hover:bg-[#151C2D]/40">
                <td className="py-3.5 px-4 text-[#9299AD] font-mono text-xs">Today, 09:00 AM</td>
                <td className="py-3.5 px-4 font-bold text-[#F8FAFC]">Pre-Due Courtesy Check-in</td>
                <td className="py-3.5 px-4 font-mono">18 eligible</td>
                <td className="py-3.5 px-4 font-mono text-[#22D3EE] font-bold">2 drafted</td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2.5 py-1 rounded text-xs font-bold bg-[#34D399]/20 text-[#34D399]">
                    Completed
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-[#151C2D]/40">
                <td className="py-3.5 px-4 text-[#9299AD] font-mono text-xs">Today, 08:30 AM</td>
                <td className="py-3.5 px-4 font-bold text-[#F8FAFC]">Due Date Milestone Notice</td>
                <td className="py-3.5 px-4 font-mono">14 eligible</td>
                <td className="py-3.5 px-4 font-mono text-[#22D3EE] font-bold">3 queued for approval</td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2.5 py-1 rounded text-xs font-bold bg-[#34D399]/20 text-[#34D399]">
                    Completed
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-[#151C2D]/40">
                <td className="py-3.5 px-4 text-[#9299AD] font-mono text-xs">Yesterday, 06:00 PM</td>
                <td className="py-3.5 px-4 font-bold text-[#F8FAFC]">First Escalation (7 Days Overdue)</td>
                <td className="py-3.5 px-4 font-mono">8 eligible</td>
                <td className="py-3.5 px-4 font-mono text-[#22D3EE] font-bold">1 queued for approval</td>
                <td className="py-3.5 px-4 text-center">
                  <span className="px-2.5 py-1 rounded text-xs font-bold bg-[#34D399]/20 text-[#34D399]">
                    Completed
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Creating / Editing Rule */}
      {isRuleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl p-6">
            <h3 className="text-lg font-bold text-[#F8FAFC] mb-1">
              {editingRuleId ? "Edit Automation Rule" : "Configure New Collection Rule"}
            </h3>
            <p className="text-xs text-[#9299AD] mb-5 leading-relaxed">
              Specify timing offsets, escalation tone level, and sign-off requirements.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                  Rule Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. VIP Friendly Notice"
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Send friendly notification prior to milestone"
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                    Days Offset
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="90"
                    value={daysOffset}
                    onChange={(e) => setDaysOffset(Number(e.target.value))}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                    Offset Basis
                  </label>
                  <select
                    value={offsetBasis}
                    onChange={(e) => setOffsetBasis(e.target.value as any)}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option value="before_due">Before Due Date</option>
                    <option value="on_due">On Due Date</option>
                    <option value="after_due">After Due Date (Overdue)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                    Reminder Tone
                  </label>
                  <select
                    value={reminderLevel}
                    onChange={(e) => setReminderLevel(e.target.value as ReminderLevel)}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option value="friendly">Friendly</option>
                    <option value="professional">Professional</option>
                    <option value="firm">Firm</option>
                    <option value="escalation">Escalation Notice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">
                    Approval Policy
                  </label>
                  <select
                    value={approvalRequired ? "yes" : "no"}
                    onChange={(e) => setApprovalRequired(e.target.value === "yes")}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option value="yes">Human Approval Required</option>
                    <option value="no">Autonomous Dispatch</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsRuleModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white text-sm font-bold shadow-glow-violet"
                >
                  {editingRuleId ? "Save Changes" : "Create Rule"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
