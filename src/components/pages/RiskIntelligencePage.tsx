"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  RefreshCw, 
  Sparkles, 
  ArrowUpRight, 
  Clock, 
  Sliders, 
  Building2, 
  ChevronRight,
  Info
} from "lucide-react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip 
} from "recharts";

export function RiskIntelligencePage() {
  const { 
    clients, 
    setSelectedClientForModal, 
    recalculateRisk, 
    isRecalculatingRisk 
  } = useApp();

  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>("All");

  const lowRiskCount = clients.filter((c) => c.riskCategory === "Low").length;
  const medRiskCount = clients.filter((c) => c.riskCategory === "Medium").length;
  const highRiskCount = clients.filter((c) => c.riskCategory === "High").length;

  const riskDistributionData = [
    { name: "Low Risk (0–34)", value: lowRiskCount || 2, color: "#34D399" },
    { name: "Medium Risk (35–69)", value: medRiskCount || 2, color: "#FBBF24" },
    { name: "High Risk (70–100)", value: highRiskCount || 2, color: "#FB7185" },
  ];

  const highRiskClients = clients.filter((c) => c.riskCategory === "High");

  const predictions = [
    {
      client: "Nexus Digital Labs",
      invoice: "INV-2026-081",
      amount: 640000,
      predictedDate: "Nov 14, 2026",
      confidence: 84,
      driver: "21-day average quarterly lag & AP backlog",
      recommendedAction: "Split payment agreement with upfront 50% commitment",
    },
    {
      client: "Zenith Retail Systems",
      invoice: "INV-2026-079",
      amount: 360000,
      predictedDate: "Nov 25, 2026",
      confidence: 91,
      driver: "Critical 69-day silence; store restructuring",
      recommendedAction: "Formal legal demand letter + license suspension warning",
    },
    {
      client: "Hyperion Logix",
      invoice: "INV-2026-085",
      amount: 350000,
      predictedDate: "Nov 08, 2026",
      confidence: 76,
      driver: "Budget re-allocation cycle at month-end",
      recommendedAction: "Direct phone call to Finance Controller Karthik S.",
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Receivables Risk Intelligence
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/30 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              Transparent Scoring Matrix
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Explainable credit risk heuristics based on verified historical payment patterns and aging velocity.
          </p>
        </div>

        <button
          onClick={() => recalculateRisk()}
          disabled={isRecalculatingRisk}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-bold shadow-glow-violet transition-all active:scale-95"
        >
          <RefreshCw className={`w-4 h-4 ${isRecalculatingRisk ? "animate-spin" : ""}`} />
          <span>{isRecalculatingRisk ? "Recalibrating Heuristics..." : "Recalculate Risk Engine"}</span>
        </button>
      </div>

      {/* Top Section: High-Risk Alerts Banner */}
      {highRiskClients.length > 0 && (
        <div className="p-5 rounded-2xl bg-[#FB7185]/10 border border-[#FB7185]/30 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-[#FB7185] shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-[#FB7185] text-base">
              Critical Receivables Exposure Detected ({highRiskClients.length} Counterparties)
            </h4>
            <p className="text-[#F8FAFC] text-sm mt-1 leading-relaxed">
              <strong>Nexus Digital Labs</strong> and <strong>Zenith Retail Systems</strong> hold ₹10,00,000 in combined delinquent exposure past standard grace periods. Immediate supervisory intervention recommended before next milestone release.
            </p>
          </div>
        </div>
      )}

      {/* Grid: Portfolio Distribution (5 Cols) + Factor Weights Breakdown (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Portfolio Risk Distribution */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">Portfolio Risk Distribution</h3>
            <p className="text-xs text-[#9299AD] mt-1">
              Active counterparties grouped by financial risk tier.
            </p>

            <div className="h-56 w-full my-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#151C2D",
                      borderColor: "#252D40",
                      borderRadius: "12px",
                      color: "#F8FAFC",
                      fontSize: "13px",
                    }}
                  />
                  <Pie
                    data={riskDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={88}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {riskDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#111625" strokeWidth={2} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 text-sm">
              {riskDistributionData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#151C2D]/60 border border-[#252D40]/50">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[#F8FAFC] font-semibold">{item.name}</span>
                  </div>
                  <span className="font-mono font-bold text-[#F8FAFC]">
                    {item.value} Clients ({((item.value / clients.length) * 100).toFixed(0)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Heuristic Weights & Explainability Formula (7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
                <h3 className="text-base font-bold text-[#F8FAFC]">Transparent Heuristic Factors</h3>
              </div>
              <span className="text-xs text-[#22D3EE] font-mono font-bold bg-[#151C2D] px-2.5 py-1 rounded border border-[#252D40]">
                FR-11 Compliant
              </span>
            </div>

            <p className="text-sm text-[#9299AD] leading-relaxed mb-4">
              Unlike opaque credit scores, CollectIQ calculates risk deterministically using five auditable factors weighted by historical predictive power:
            </p>

            <div className="space-y-3 text-sm">
              <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#F8FAFC]">1. Average Payment Delay</span>
                  <span className="font-mono font-bold text-[#FB7185] text-sm">30% Weight</span>
                </div>
                <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
                  Historical days past invoice due date across closed invoice cycles.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#F8FAFC]">2. Overdue Invoice Ratio</span>
                  <span className="font-mono font-bold text-[#FB7185] text-sm">25% Weight</span>
                </div>
                <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
                  Ratio of current delinquent balances against total cumulative invoiced revenue.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#F8FAFC]">3. Payment Consistency & Frequency</span>
                  <span className="font-mono font-bold text-[#22D3EE] text-sm">20% Weight</span>
                </div>
                <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
                  Variance in settlement cadence; regular batch schedules score favorably.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#F8FAFC]">4. Outstanding Exposure Volume</span>
                  <span className="font-mono font-bold text-[#FBBF24] text-sm">15% Weight</span>
                </div>
                <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
                  Total capital at risk relative to workspace receivables capacity.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#F8FAFC]">5. Missed Deadlines Frequency</span>
                  <span className="font-mono font-bold text-[#34D399] text-sm">10% Weight</span>
                </div>
                <p className="text-xs text-[#9299AD] mt-1 leading-relaxed">
                  Count of times reminders were escalated past Stage 3 (21 days).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Predicted Late Payments Forecasting */}
      <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">AI Predicted Late Payments</h3>
            <p className="text-xs text-[#9299AD] mt-0.5">
              Model estimates expected settlement date with actionable risk mitigation.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[#A78BFA]">Heuristic Coverage: 100%</span>
        </div>

        <div className="border border-[#252D40] rounded-xl overflow-x-auto bg-[#0B0F19]">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Invoice</th>
                <th className="py-3.5 px-4 text-right">Exposure</th>
                <th className="py-3.5 px-4">Predicted Date</th>
                <th className="py-3.5 px-4 text-center">Confidence</th>
                <th className="py-3.5 px-4">Primary Delay Driver</th>
                <th className="py-3.5 px-4">Recommended Mitigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60 text-sm">
              {predictions.map((p, idx) => (
                <tr key={idx} className="hover:bg-[#151C2D]/40 transition-colors">
                  <td className="py-4 px-4 font-bold text-[#F8FAFC]">{p.client}</td>
                  <td className="py-4 px-4 font-mono font-bold text-[#A78BFA]">{p.invoice}</td>
                  <td className="py-4 px-4 text-right font-mono font-extrabold text-[#FB7185]">
                    {formatCurrency(p.amount)}
                  </td>
                  <td className="py-4 px-4 text-[#22D3EE] font-semibold">{p.predictedDate}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30">
                      {p.confidence}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-xs text-[#9299AD]">{p.driver}</td>
                  <td className="py-4 px-4 text-xs text-[#34D399] font-semibold">{p.recommendedAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Client Risk Scores Matrix Table */}
      <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">Client Risk Scorecard Matrix</h3>
            <p className="text-xs text-[#9299AD] mt-0.5">
              Click any client to open full 360° factor inspection and communication history.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#9299AD]">Filter:</span>
            <select
              value={selectedRiskFilter}
              onChange={(e) => setSelectedRiskFilter(e.target.value)}
              className="bg-[#151C2D] border border-[#252D40] rounded-xl px-3.5 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
            >
              <option value="All">All Categories</option>
              <option value="High">High Risk (70–100)</option>
              <option value="Medium">Medium Risk (35–69)</option>
              <option value="Low">Low Risk (0–34)</option>
            </select>
          </div>
        </div>

        <div className="border border-[#252D40] rounded-xl overflow-x-auto bg-[#0B0F19]">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Client Name</th>
                <th className="py-3.5 px-4 text-center">Risk Score</th>
                <th className="py-3.5 px-4 text-center">Category</th>
                <th className="py-3.5 px-4 text-right">Avg Lag</th>
                <th className="py-3.5 px-4 text-right">Outstanding</th>
                <th className="py-3.5 px-4">Primary AI Rationale</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60">
              {clients
                .filter((c) => selectedRiskFilter === "All" || c.riskCategory === selectedRiskFilter)
                .map((c) => (
                  <tr key={c.id} className="hover:bg-[#151C2D]/40 transition-colors">
                    <td className="py-4 px-4">
                      <div
                        onClick={() => setSelectedClientForModal(c)}
                        className="font-bold text-sm text-[#F8FAFC] hover:text-[#22D3EE] cursor-pointer"
                      >
                        {c.companyName}
                      </div>
                      <div className="text-xs text-[#9299AD] mt-0.5">{c.email}</div>
                    </td>

                    <td className="py-4 px-4 text-center font-mono font-extrabold text-base">
                      <span className={c.riskCategory === "High" ? "text-[#FB7185]" : c.riskCategory === "Medium" ? "text-[#FBBF24]" : "text-[#34D399]"}>
                        {c.riskScore}/100
                      </span>
                    </td>

                    <td className="py-4 px-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          c.riskCategory === "High"
                            ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/30"
                            : c.riskCategory === "Medium"
                            ? "bg-[#FBBF24]/20 text-[#FBBF24] border border-[#FBBF24]/30"
                            : "bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/30"
                        }`}
                      >
                        {c.riskCategory}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right font-mono font-bold text-sm text-[#F8FAFC]">
                      +{c.avgPaymentDelayDays}d
                    </td>

                    <td className="py-4 px-4 text-right font-mono font-extrabold text-sm text-[#FB7185]">
                      {formatCurrency(c.outstandingBalance)}
                    </td>

                    <td className="py-4 px-4 text-xs text-[#9299AD] max-w-xs truncate leading-relaxed">
                      {c.riskFactors.explanation}
                    </td>

                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => setSelectedClientForModal(c)}
                        className="px-3 py-1.5 rounded-lg bg-[#151C2D] hover:bg-[#1E2638] text-[#22D3EE] border border-[#252D40] font-bold text-xs transition-colors"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
