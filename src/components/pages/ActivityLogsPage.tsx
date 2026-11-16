"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  ScrollText, 
  Search, 
  Filter, 
  Bot, 
  User, 
  Server, 
  ShieldCheck, 
  Clock, 
  Download 
} from "lucide-react";

export function ActivityLogsPage() {
  const { auditLogs, addToast, globalSearch } = useApp();

  const [search, setSearch] = useState("");
  const [selectedActorType, setSelectedActorType] = useState<string>("All");

  const filteredLogs = auditLogs.filter((log) => {
    if (selectedActorType !== "All" && log.actorType !== selectedActorType) {
      return false;
    }
    const q = (search || globalSearch).toLowerCase().trim();
    if (q) {
      const matchActor = log.actor.toLowerCase().includes(q);
      const matchAction = log.action.toLowerCase().includes(q);
      const matchDetails = log.details.toLowerCase().includes(q);
      const matchResource = log.resourceType.toLowerCase().includes(q);
      if (!matchActor && !matchAction && !matchDetails && !matchResource) {
        return false;
      }
    }
    return true;
  });

  const handleExportAudit = () => {
    const csv =
      "Timestamp,Actor,Actor Type,Action,Resource Type,Details,IP\n" +
      filteredLogs
        .map(
          (l) =>
            `"${l.timestamp}","${l.actor}","${l.actorType}","${l.action}","${l.resourceType}","${l.details}","${l.ipAddress}"`
        )
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CollectIQ_Audit_Trail_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    addToast("Audit Log Exported", "Complete immutable event log downloaded as CSV.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Activity Logs & Security Audit Trail
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#151C2D] text-[#34D399] border border-[#252D40] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              SOC-2 Type II Read-Only
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Immutable chronicle of financial mutations, reminder approvals, and autonomous agent actions.
          </p>
        </div>

        <button
          onClick={handleExportAudit}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111625] hover:bg-[#151C2D] border border-[#252D40] text-sm font-semibold text-[#F8FAFC] transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#22D3EE]" />
          <span>Export Audit Log</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="relative w-full sm:w-88">
          <Search className="w-4 h-4 text-[#9299AD] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search action, actor, or details..."
            className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-10 pr-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#9299AD] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-medium text-[#9299AD] whitespace-nowrap">Actor Type:</span>
          <select
            value={selectedActorType}
            onChange={(e) => setSelectedActorType(e.target.value)}
            className="bg-[#151C2D] border border-[#252D40] rounded-xl px-3.5 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          >
            <option value="All">All Actors</option>
            <option value="User">Human User</option>
            <option value="AI Agent">CollectIQ AI Agent</option>
            <option value="System">System Worker</option>
          </select>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="border border-[#252D40] rounded-2xl overflow-hidden bg-[#111625] shadow-card-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Actor</th>
                <th className="py-3.5 px-4 text-center">Type</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Resource</th>
                <th className="py-3.5 px-4">Event Details</th>
                <th className="py-3.5 px-4 text-right">Host / Worker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60 text-sm">
              {filteredLogs.map((log) => {
                const isAI = log.actorType === "AI Agent";
                const isUser = log.actorType === "User";

                return (
                  <tr key={log.id} className="hover:bg-[#151C2D]/40 transition-colors">
                    <td className="py-4 px-4 text-[#9299AD] font-mono text-xs whitespace-nowrap">
                      {log.timestamp}
                    </td>

                    <td className="py-4 px-4 font-bold text-[#F8FAFC]">
                      {log.actor}
                    </td>

                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold ${
                          isAI
                            ? "bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30"
                            : isUser
                            ? "bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30"
                            : "bg-[#64748B]/20 text-[#9299AD] border border-[#64748B]/30"
                        }`}
                      >
                        {isAI ? <Bot className="w-3.5 h-3.5" /> : isUser ? <User className="w-3.5 h-3.5" /> : <Server className="w-3.5 h-3.5" />}
                        {log.actorType}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-xs text-[#34D399]">
                      {log.action}
                    </td>

                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded bg-[#151C2D] border border-[#252D40] text-xs font-semibold text-[#F8FAFC]">
                        {log.resourceType}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-[#F8FAFC] max-w-sm leading-relaxed">
                      {log.details}
                    </td>

                    <td className="py-4 px-4 text-right font-mono text-xs text-[#64748B]">
                      {log.ipAddress}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
