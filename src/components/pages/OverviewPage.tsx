"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { 
  DollarSign, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  Bot, 
  Sparkles, 
  TrendingUp, 
  Calendar, 
  Plus, 
  ChevronRight, 
  ShieldAlert, 
  Filter, 
  Send, 
  Check, 
  Eye, 
  Layers,
  ArrowRight,
  Zap
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { cashFlowTrendData } from "@/lib/mockData";

export function OverviewPage() {
  const { 
    kpis, 
    invoices, 
    activities, 
    setActiveNav, 
    setIsCreateInvoiceModalOpen,
    setIsRecordPaymentModalOpen,
    setPreselectedInvoiceForPayment,
    setSelectedClientForModal,
    clients,
    approveReminder,
    reminders
  } = useApp();

  const [timeFilter, setTimeFilter] = useState<"weekly" | "monthly">("monthly");
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(3); // 3 = APPROVE stage

  // Sparkline data for KPI cards
  const sparklineOutstanding = [
    { v: 21 }, { v: 22 }, { v: 21.5 }, { v: 23 }, { v: 24.2 }, { v: 24.8 }
  ];
  const sparklineOverdue = [
    { v: 4.8 }, { v: 5.1 }, { v: 5.4 }, { v: 5.9 }, { v: 6.1 }, { v: 6.4 }
  ];
  const sparklineCollected = [
    { v: 12 }, { v: 13.5 }, { v: 15 }, { v: 16.2 }, { v: 17.5 }, { v: 18.2 }
  ];
  const sparklineDso = [
    { v: 38 }, { v: 36 }, { v: 35 }, { v: 34 }, { v: 33 }, { v: 32 }
  ];

  // Aging analysis data
  const agingData = [
    { range: "Current", amount: kpis.agingBuckets.current, color: "#34D399", desc: "Within agreed terms" },
    { range: "1–30 Days", amount: kpis.agingBuckets.d1_30, color: "#22D3EE", desc: "1 to 30 days overdue" },
    { range: "31–60 Days", amount: kpis.agingBuckets.d31_60, color: "#FBBF24", desc: "31 to 60 days overdue" },
    { range: "61–90 Days", amount: kpis.agingBuckets.d61_90, color: "#F97316", desc: "61 to 90 days overdue" },
    { range: "90+ Days", amount: kpis.agingBuckets.d90_plus, color: "#FB7185", desc: "Critical delinquency" },
  ];

  const totalAgingSum = agingData.reduce((acc, curr) => acc + curr.amount, 0);

  // Priority Collections
  const priorityInvoices = invoices
    .filter((inv) => inv.balanceDue > 0)
    .sort((a, b) => (b.daysOverdue * b.balanceDue) - (a.daysOverdue * a.balanceDue))
    .slice(0, 5);

  const workflowSteps = [
    { id: 1, label: "DETECT", desc: "Continuous ledger ingestion", status: "complete" },
    { id: 2, label: "ASSESS", desc: "Risk scoring & history", status: "complete" },
    { id: 3, label: "DRAFT", desc: "Contextual tone synthesis", status: "complete" },
    { id: 4, label: "APPROVE", desc: "Finance Manager sign-off", status: "active" },
    { id: 5, label: "SEND", desc: "Idempotent Resend relay", status: "pending" },
    { id: 6, label: "LOG", desc: "Audit trail & balance sync", status: "pending" },
  ];

  return (
    <div className="space-y-7 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Good morning, Finance Team
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
              AI Agent Active
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Here's your receivables intelligence for today. Autonomous collections and cash-flow monitoring active.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-[#111625] border border-[#252D40] text-sm text-[#9299AD] flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-[#22D3EE]" />
            <span className="text-[#F8FAFC] font-semibold">Monday, Nov 2, 2026</span>
          </div>

          <button
            onClick={() => setIsCreateInvoiceModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] text-white text-sm font-semibold shadow-glow-violet transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>
        </div>
      </div>

      {/* KPI Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Outstanding */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] hover:border-[#8B5CF6]/50 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#8B5CF6]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Total Outstanding</span>
            <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA]">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold font-mono tracking-tight text-[#F8FAFC]">
              {formatCurrency(kpis.totalOutstanding)}
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="flex items-center gap-1 text-xs font-bold text-[#FB7185]">
                <ArrowUpRight className="w-4 h-4" />
                +4.2%
                <span className="text-[#9299AD] font-normal ml-1">vs last month</span>
              </span>
              <div className="w-20 h-7">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineOutstanding}>
                    <Area type="monotone" dataKey="v" stroke="#8B5CF6" fill="rgba(139, 92, 246, 0.25)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Overdue Amount */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] hover:border-[#FB7185]/50 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#FB7185]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Overdue Amount</span>
            <div className="w-9 h-9 rounded-xl bg-[#FB7185]/15 border border-[#FB7185]/30 flex items-center justify-center text-[#FB7185]">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold font-mono tracking-tight text-[#FB7185]">
              {formatCurrency(kpis.overdueAmount)}
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="flex items-center gap-1 text-xs font-bold text-[#FB7185]">
                <ArrowUpRight className="w-4 h-4" />
                +12.8%
                <span className="text-[#9299AD] font-normal ml-1">requires review</span>
              </span>
              <div className="w-20 h-7">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineOverdue}>
                    <Area type="monotone" dataKey="v" stroke="#FB7185" fill="rgba(251, 113, 133, 0.25)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Collected This Month */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] hover:border-[#34D399]/50 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#34D399]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Collected This Month</span>
            <div className="w-9 h-9 rounded-xl bg-[#34D399]/15 border border-[#34D399]/30 flex items-center justify-center text-[#34D399]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold font-mono tracking-tight text-[#34D399]">
              {formatCurrency(kpis.collectedThisMonth)}
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="flex items-center gap-1 text-xs font-bold text-[#34D399]">
                <ArrowUpRight className="w-4 h-4" />
                +18.4%
                <span className="text-[#9299AD] font-normal ml-1">vs target</span>
              </span>
              <div className="w-20 h-7">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineCollected}>
                    <Area type="monotone" dataKey="v" stroke="#34D399" fill="rgba(52, 211, 153, 0.25)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: DSO */}
        <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] hover:border-[#22D3EE]/50 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#22D3EE]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Days Sales Outstanding</span>
            <div className="w-9 h-9 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE]">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold font-mono tracking-tight text-[#22D3EE]">
              {kpis.dso} Days
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="flex items-center gap-1 text-xs font-bold text-[#34D399]">
                <ArrowDownRight className="w-4 h-4" />
                -3 Days
                <span className="text-[#9299AD] font-normal ml-1">vs industry (35d)</span>
              </span>
              <div className="w-20 h-7">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineDso}>
                    <Area type="monotone" dataKey="v" stroke="#22D3EE" fill="rgba(34, 211, 238, 0.25)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Cash Flow Intelligence & Signature AI Collections Agent Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section A: Cash Flow Intelligence Area Chart (7 Cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-5 h-5 text-[#22D3EE]" />
                  <h3 className="text-base font-bold text-[#F8FAFC]">Cash Flow Intelligence</h3>
                </div>
                <p className="text-xs text-[#9299AD] mt-1">
                  Expected receivables forecast vs actual bank receipts.
                </p>
              </div>

              {/* Time Filters */}
              <div className="flex items-center p-1 rounded-xl bg-[#151C2D] border border-[#252D40] self-start sm:self-auto">
                <button
                  onClick={() => setTimeFilter("weekly")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    timeFilter === "weekly"
                      ? "bg-[#8B5CF6] text-white shadow-sm"
                      : "text-[#9299AD] hover:text-[#F8FAFC]"
                  }`}
                >
                  Weekly
                </button>
                <button
                  onClick={() => setTimeFilter("monthly")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    timeFilter === "monthly"
                      ? "bg-[#8B5CF6] text-white shadow-sm"
                      : "text-[#9299AD] hover:text-[#F8FAFC]"
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>

            {/* Chart Legends */}
            <div className="flex items-center gap-6 text-sm text-[#9299AD] mb-4">
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                <span className="font-medium text-[#F8FAFC]">Expected Collections</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-1.5 rounded-full bg-[#22D3EE]" />
                <span className="font-medium text-[#F8FAFC]">Actual Receipts (Settled)</span>
              </span>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashFlowTrendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E2638" />
                  <XAxis dataKey="date" stroke="#64748B" fontSize={12} tickLine={false} />
                  <YAxis
                    stroke="#64748B"
                    fontSize={12}
                    tickLine={false}
                    tickFormatter={(val) => `₹${val / 100000}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#151C2D",
                      borderColor: "#252D40",
                      borderRadius: "12px",
                      color: "#F8FAFC",
                      fontSize: "13px",
                      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.8)",
                    }}
                    formatter={(value: any) => [formatCurrency(Number(value)), ""]}
                  />
                  <Area
                    type="monotone"
                    dataKey="expected"
                    name="Expected"
                    stroke="#8B5CF6"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorExpected)"
                  />
                  <Area
                    type="monotone"
                    dataKey="actual"
                    name="Actual"
                    stroke="#22D3EE"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorActual)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#1E2638] flex items-center justify-between text-xs text-[#9299AD]">
            <span>Next forecast wave: Nov 05–15 projected at ₹23.5 Lakhs</span>
            <button
              onClick={() => setActiveNav("analytics")}
              className="text-[#22D3EE] hover:underline font-bold flex items-center gap-1.5"
            >
              <span>Detailed Cash Flow</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Section B: Signature AI Collections Agent Panel (5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-b from-[#151C2D] to-[#111625] border border-[#8B5CF6]/35 shadow-aurora flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#8B5CF6]/15 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] flex items-center justify-center text-white shadow-glow-violet">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#F8FAFC] flex items-center gap-2">
                    Autonomous Collections Agent
                    <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                  </h3>
                  <p className="text-xs text-[#22D3EE] font-semibold">Status: Active & Optimizing</p>
                </div>
              </div>

              <button
                onClick={() => setActiveNav("ai-collections")}
                className="px-3 py-1.5 rounded-lg bg-[#8B5CF6]/25 hover:bg-[#8B5CF6]/35 text-[#A78BFA] text-xs font-bold border border-[#8B5CF6]/40 transition-colors"
              >
                Command Center
              </button>
            </div>

            {/* Agent Live Telemetry Stats */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 rounded-xl bg-[#0B0F19]/85 border border-[#252D40]">
                <span className="text-xs uppercase font-bold text-[#9299AD]">Invoices Analyzed</span>
                <div className="text-xl font-bold font-mono text-[#F8FAFC] mt-1">
                  {kpis.invoicesAnalyzed}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0F19]/85 border border-[#252D40]">
                <span className="text-xs uppercase font-bold text-[#9299AD]">Reminders Drafted</span>
                <div className="text-xl font-bold font-mono text-[#22D3EE] mt-1">
                  {kpis.remindersDrafted}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0F19]/85 border border-[#252D40]">
                <span className="text-xs uppercase font-bold text-[#9299AD]">Pending Approvals</span>
                <div className="text-xl font-bold font-mono text-[#FB7185] mt-1">
                  {kpis.pendingApprovals}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0F19]/85 border border-[#252D40]">
                <span className="text-xs uppercase font-bold text-[#9299AD]">Successful Collections</span>
                <div className="text-xl font-bold font-mono text-[#34D399] mt-1">
                  {kpis.successfulCollections}
                </div>
              </div>
            </div>

            {/* Signature Concept: Agentic AI Workflow visualizer */}
            <div className="p-4 rounded-xl bg-[#0B0F19]/90 border border-[#252D40] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#F8FAFC] uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#22D3EE]" />
                  Agentic Pipeline
                </span>
                <span className="text-[#A78BFA] font-mono font-semibold">6-Stage Execution</span>
              </div>

              <div className="grid grid-cols-6 gap-1.5 relative">
                {workflowSteps.map((step) => {
                  const isDone = step.status === "complete";
                  const isActive = step.status === "active";
                  return (
                    <div
                      key={step.id}
                      onClick={() => setActiveWorkflowStep(step.id)}
                      className={`flex flex-col items-center cursor-pointer p-2 rounded-lg text-center transition-all ${
                        isActive
                          ? "bg-[#8B5CF6]/30 border border-[#8B5CF6] text-white shadow-glow-violet"
                          : isDone
                          ? "bg-[#1E2638]/60 text-[#34D399]"
                          : "bg-[#111625] text-[#64748B]"
                      }`}
                    >
                      <div className="text-[11px] font-bold font-mono tracking-tight">
                        {step.label}
                      </div>
                      <div className="mt-1.5">
                        {isDone ? (
                          <Check className="w-3.5 h-3.5 text-[#34D399]" />
                        ) : isActive ? (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE] animate-ping" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#252D40]" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-xs text-[#9299AD] bg-[#151C2D] p-2.5 rounded-lg border border-[#252D40]/70 flex items-center justify-between">
                <span>
                  Current Action: <strong className="text-[#F8FAFC]">6 Reminders awaiting Finance review</strong>
                </span>
                <button
                  onClick={() => setActiveNav("ai-collections")}
                  className="text-[#22D3EE] font-bold hover:underline"
                >
                  Review
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#1E2638]/80 flex items-center justify-between">
            <span className="text-xs text-[#9299AD]">Autonomous threshold: ₹5,00,000 max</span>
            <button
              onClick={() => setActiveNav("automation-rules")}
              className="text-xs text-[#A78BFA] hover:text-white font-bold transition-colors"
            >
              Configure Policy →
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Grid: Invoice Aging Analysis & Recent AI Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section C: Invoice Aging Analysis (6 Cols) */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-[#F8FAFC]">Invoice Aging Analysis</h3>
                <p className="text-xs text-[#9299AD] mt-0.5">
                  Portfolio exposure bucketed by payment terms & delay.
                </p>
              </div>
              <span className="text-sm font-mono font-bold text-[#F8FAFC]">
                Total: {formatCurrency(totalAgingSum)}
              </span>
            </div>

            {/* Stacked Progress Bar */}
            <div className="w-full h-3.5 rounded-full bg-[#0B0F19] overflow-hidden flex mb-5 border border-[#252D40]">
              {agingData.map((item, idx) => {
                const pct = (item.amount / totalAgingSum) * 100;
                return (
                  <div
                    key={idx}
                    title={`${item.range}: ${formatCurrency(item.amount)}`}
                    style={{ width: `${pct}%`, backgroundColor: item.color }}
                    className="h-full hover:opacity-85 transition-opacity"
                  />
                );
              })}
            </div>

            {/* Aging Details Rows */}
            <div className="space-y-2.5">
              {agingData.map((bucket, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#151C2D]/60 hover:bg-[#151C2D] border border-[#252D40]/60 transition-colors text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: bucket.color }}
                    />
                    <span className="font-bold text-[#F8FAFC]">{bucket.range}</span>
                    <span className="text-[#9299AD] text-xs">({bucket.desc})</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono font-bold text-[#F8FAFC]">
                      {formatCurrency(bucket.amount)}
                    </span>
                    <span className="text-xs font-semibold text-[#9299AD] w-14 text-right">
                      {((bucket.amount / totalAgingSum) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#1E2638] flex items-center justify-between text-xs text-[#9299AD]">
            <span>67% of exposure is current or under 30 days</span>
            <button
              onClick={() => setActiveNav("invoices")}
              className="text-[#22D3EE] hover:underline font-bold"
            >
              Filter Overdue Invoices
            </button>
          </div>
        </div>

        {/* Section E: Recent AI Activity Feed (6 Cols) */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
                <h3 className="text-base font-bold text-[#F8FAFC]">Recent AI & Autonomous Activity</h3>
              </div>
              <span className="text-xs text-[#9299AD] uppercase font-mono tracking-wider font-semibold">
                Real-Time Stream
              </span>
            </div>

            <div className="divide-y divide-[#252D40]/60 overflow-hidden">
              {activities.slice(0, 5).map((act) => (
                <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3.5">
                  <div className="mt-1">
                    {act.status === "alert" ? (
                      <span className="flex h-3 w-3 rounded-full bg-[#FB7185] ring-2 ring-[#FB7185]/30" />
                    ) : act.status === "warning" ? (
                      <span className="flex h-3 w-3 rounded-full bg-[#FBBF24] ring-2 ring-[#FBBF24]/30" />
                    ) : act.status === "success" ? (
                      <span className="flex h-3 w-3 rounded-full bg-[#34D399] ring-2 ring-[#34D399]/30" />
                    ) : (
                      <span className="flex h-3 w-3 rounded-full bg-[#22D3EE] ring-2 ring-[#22D3EE]/30" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-[#F8FAFC] truncate">{act.title}</span>
                      <span className="text-xs text-[#64748B] font-mono shrink-0">
                        {act.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#9299AD] mt-0.5 leading-relaxed line-clamp-1">{act.description}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[11px] px-2 py-0.5 rounded bg-[#151C2D] text-[#A78BFA] font-medium border border-[#252D40]">
                        {act.actor}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#1E2638] flex items-center justify-between text-xs text-[#9299AD]">
            <span>Audit retention: 365 days compliant</span>
            <button
              onClick={() => setActiveNav("activity-logs")}
              className="text-[#22D3EE] hover:underline font-bold flex items-center gap-1"
            >
              <span>Full Audit Trail</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Section D: Priority Collections Table */}
      <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-[#FB7185]" />
              <h3 className="text-base font-bold text-[#F8FAFC]">Priority Collections Attention</h3>
            </div>
            <p className="text-xs text-[#9299AD] mt-0.5">
              High exposure receivables prioritized by payment delay and AI default probability.
            </p>
          </div>

          <button
            onClick={() => setActiveNav("invoices")}
            className="text-sm text-[#22D3EE] hover:underline font-bold self-start sm:self-auto"
          >
            View All ({invoices.length}) Invoices →
          </button>
        </div>

        <div className="border border-[#252D40] rounded-xl overflow-x-auto bg-[#0B0F19]/50">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Client Name</th>
                <th className="py-3.5 px-4">Invoice ID</th>
                <th className="py-3.5 px-4 text-right">Outstanding</th>
                <th className="py-3.5 px-4">Due Date</th>
                <th className="py-3.5 px-4 text-center">Overdue</th>
                <th className="py-3.5 px-4 text-center">Risk Level</th>
                <th className="py-3.5 px-4">AI Recommendation</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60">
              {priorityInvoices.map((inv) => {
                const client = clients.find((c) => c.id === inv.clientId);
                return (
                  <tr key={inv.id} className="hover:bg-[#151C2D]/40 transition-colors">
                    <td className="py-4 px-4">
                      <div
                        onClick={() => client && setSelectedClientForModal(client)}
                        className="font-bold text-sm text-[#F8FAFC] hover:text-[#22D3EE] cursor-pointer flex items-center gap-1.5"
                      >
                        {inv.clientName}
                      </div>
                      <div className="text-xs text-[#9299AD] mt-0.5">{inv.clientEmail}</div>
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-sm text-[#A78BFA]">
                      {inv.invoiceNumber}
                    </td>

                    <td className="py-4 px-4 text-right font-mono font-extrabold text-sm text-[#F8FAFC]">
                      {formatCurrency(inv.balanceDue)}
                    </td>

                    <td className="py-4 px-4 text-xs font-medium text-[#9299AD]">{formatDate(inv.dueDate)}</td>

                    <td className="py-4 px-4 text-center">
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                          inv.daysOverdue > 30
                            ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/40"
                            : inv.daysOverdue > 0
                            ? "bg-[#FBBF24]/20 text-[#FBBF24] border border-[#FBBF24]/40"
                            : "bg-[#34D399]/20 text-[#34D399]"
                        }`}
                      >
                        {inv.daysOverdue > 0 ? `+${inv.daysOverdue}d` : "Current"}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          inv.riskLevel === "High"
                            ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/40"
                            : inv.riskLevel === "Medium"
                            ? "bg-[#FBBF24]/20 text-[#FBBF24] border border-[#FBBF24]/40"
                            : "bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/40"
                        }`}
                      >
                        {inv.riskLevel}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <span className="text-xs text-[#9299AD] line-clamp-1 max-w-xs flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                        {inv.aiRecommendation || "Follow up via standard schedule."}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setPreselectedInvoiceForPayment(inv);
                            setIsRecordPaymentModalOpen(true);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#34D399]/15 hover:bg-[#34D399]/25 text-[#34D399] border border-[#34D399]/30 font-bold text-xs transition-colors"
                        >
                          Settle
                        </button>
                        <button
                          onClick={() => setActiveNav("ai-collections")}
                          className="px-3 py-1.5 rounded-lg bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/30 text-[#A78BFA] border border-[#8B5CF6]/40 font-bold text-xs transition-colors"
                        >
                          Review Draft
                        </button>
                      </div>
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
