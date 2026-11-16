"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { 
  LineChart as LineChartIcon, 
  TrendingUp, 
  Download, 
  Calendar, 
  Clock, 
  Target, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck 
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";
import { monthlyCollectionsData, cashFlowTrendData } from "@/lib/mockData";

export function AnalyticsPage() {
  const { kpis, addToast } = useApp();

  const [dateFilter, setDateFilter] = useState("Past 6 Months");

  const dsoHistoryData = [
    { month: "May", dso: 38, benchmark: 35 },
    { month: "Jun", dso: 36, benchmark: 35 },
    { month: "Jul", dso: 35, benchmark: 35 },
    { month: "Aug", dso: 34, benchmark: 35 },
    { month: "Sep", dso: 33, benchmark: 35 },
    { month: "Oct", dso: 32, benchmark: 35 },
  ];

  const ceiScore = 88.4;

  const handleExportAnalytics = () => {
    const csvContent =
      "Month,Revenue Collected,Revenue Target,DSO,Benchmark DSO\n" +
      monthlyCollectionsData
        .map((m) => `${m.month},${m.collected},${m.target},${m.dso},35`)
        .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CollectIQ_Analytics_Report_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    addToast("Report Exported", "Receivables analytics report downloaded as CSV.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Financial Analytics & Receivables Velocity
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30">
              Real-Time Heuristics
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Macro-level metrics on Days Sales Outstanding, collection effectiveness, and cash flow liquidity.
          </p>
        </div>

        <button
          onClick={handleExportAnalytics}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111625] hover:bg-[#151C2D] border border-[#252D40] text-sm font-semibold text-[#F8FAFC] transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#22D3EE]" />
          <span>Export Analytics Report</span>
        </button>
      </div>

      {/* KPI Trio Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* DSO */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Days Sales Outstanding (DSO)</span>
            <div className="w-9 h-9 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE]">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-4xl font-extrabold font-mono text-[#22D3EE]">
              32 Days
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#34D399] mt-3">
              <ArrowDownRight className="w-4 h-4" />
              <span>Down 6 days over last 5 months (Industry avg: 35d)</span>
            </div>
          </div>
        </div>

        {/* CEI */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Collection Effectiveness Index</span>
            <div className="w-9 h-9 rounded-xl bg-[#34D399]/15 border border-[#34D399]/30 flex items-center justify-center text-[#34D399]">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-4xl font-extrabold font-mono text-[#34D399]">
              {ceiScore}%
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#34D399] mt-3">
              <ArrowUpRight className="w-4 h-4" />
              <span>Top decile efficiency (&gt;80% benchmark)</span>
            </div>
          </div>
        </div>

        {/* Average Delay */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Average Payment Delay</span>
            <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA]">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-4xl font-extrabold font-mono text-[#F8FAFC]">
              +5.4 Days
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#9299AD] mt-3 font-medium">
              <span>Reduced from +14.2 days prior to AI implementation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Row 1: DSO Trend vs Benchmark & Revenue vs Target */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* DSO Trend */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#F8FAFC]">DSO Trend vs Industry Benchmark</h3>
              <p className="text-xs text-[#9299AD] mt-0.5">
                Continuous reduction in working capital turnaround cycles.
              </p>
            </div>
            <span className="text-xs font-mono text-[#34D399] font-bold">-16% DSO Reduction</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dsoHistoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E2638" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} domain={[25, 45]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#151C2D",
                    borderColor: "#252D40",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                    fontSize: "13px",
                  }}
                  formatter={(val: any) => [`${val} Days`, ""]}
                />
                <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
                <Line
                  type="monotone"
                  dataKey="dso"
                  name="CollectIQ Workspace DSO"
                  stroke="#22D3EE"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#22D3EE" }}
                />
                <Line
                  type="monotone"
                  dataKey="benchmark"
                  name="SaaS Benchmark (35d)"
                  stroke="#64748B"
                  strokeDasharray="4 4"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Revenue vs Target */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#F8FAFC]">Revenue Collected vs Quota Target</h3>
              <p className="text-xs text-[#9299AD] mt-0.5">
                Monthly cash settled against projected receivables target.
              </p>
            </div>
            <span className="text-xs font-mono text-[#22D3EE] font-bold">104% Target Attainment</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyCollectionsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E2638" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis
                  stroke="#64748B"
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `₹${v / 100000}L`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#151C2D",
                    borderColor: "#252D40",
                    borderRadius: "12px",
                    color: "#F8FAFC",
                    fontSize: "13px",
                  }}
                  formatter={(val: any) => [formatCurrency(Number(val)), ""]}
                />
                <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
                <Bar dataKey="target" name="Monthly Target" fill="#252D40" radius={[5, 5, 0, 0]} />
                <Bar dataKey="collected" name="Settled Receipts" fill="#8B5CF6" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Cash Flow Forecast Model Details */}
      <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">Forward Cash Flow Liquidity Projection</h3>
            <p className="text-xs text-[#9299AD] mt-0.5">
              Projected weekly inflows for November 2026 calibrated using counterparty delay history.
            </p>
          </div>
          <span className="text-xs text-[#A78BFA] font-mono font-bold">Confidence Band: 92%</span>
        </div>

        <div className="h-68 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cashFlowTrendData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E2638" />
              <XAxis dataKey="date" stroke="#64748B" fontSize={12} tickLine={false} />
              <YAxis
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                tickFormatter={(v) => `₹${v / 100000}L`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#151C2D",
                  borderColor: "#252D40",
                  borderRadius: "12px",
                  color: "#F8FAFC",
                  fontSize: "13px",
                }}
                formatter={(val: any) => [val ? formatCurrency(Number(val)) : "Pending settlement", ""]}
              />
              <Area
                type="monotone"
                dataKey="expected"
                name="Projected Collections"
                stroke="#22D3EE"
                strokeWidth={2.5}
                fill="url(#analyticsGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
