"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { 
  CreditCard, 
  Search, 
  Plus, 
  CheckCircle2, 
  TrendingUp, 
  Receipt, 
  Download, 
  Building2, 
  Eye, 
  ShieldCheck, 
  Calendar,
  Filter
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { monthlyCollectionsData } from "@/lib/mockData";

export function PaymentsPage() {
  const { 
    payments, 
    setIsRecordPaymentModalOpen, 
    setSelectedReceiptPayment,
    addToast,
    globalSearch
  } = useApp();

  const [search, setSearch] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<string>("All");

  const totalPaymentsReceived = payments.reduce((acc, p) => acc + p.amount, 0);

  const filteredPayments = payments.filter((p) => {
    if (selectedMethod !== "All" && p.paymentMethod !== selectedMethod) {
      return false;
    }
    const q = (search || globalSearch).toLowerCase().trim();
    if (q) {
      const matchClient = p.clientName.toLowerCase().includes(q);
      const matchInvoice = p.invoiceNumber.toLowerCase().includes(q);
      const matchRef = p.transactionReference.toLowerCase().includes(q);
      const matchReceipt = p.receiptNumber.toLowerCase().includes(q);
      if (!matchClient && !matchInvoice && !matchRef && !matchReceipt) {
        return false;
      }
    }
    return true;
  });

  const handleExportCSV = () => {
    const headers = "Receipt Number,Invoice Number,Client,Date,Method,Reference,Amount,Status\n";
    const rows = filteredPayments
      .map(
        (p) =>
          `"${p.receiptNumber}","${p.invoiceNumber}","${p.clientName}","${p.paymentDate}","${p.paymentMethod}","${p.transactionReference}",${p.amount},"${p.status}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CollectIQ_Payments_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    addToast("Export Successful", "Payment transaction ledger exported.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Payment Transactions
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/30">
              {payments.length} Transactions Settled
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Real-time multi-channel payment reconciliation with verified idempotency keys.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#111625] hover:bg-[#151C2D] border border-[#252D40] text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          <button
            onClick={() => setIsRecordPaymentModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#34D399] to-[#059669] hover:from-[#10B981] text-white text-sm font-semibold shadow-lg shadow-emerald-950/40 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Record Payment</span>
          </button>
        </div>
      </div>

      {/* Highlights & Trend Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Metric Cards (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-28 h-28 bg-[#34D399]/10 rounded-full blur-xl pointer-events-none" />
            <span className="text-sm font-semibold text-[#9299AD]">Total Payments Recorded</span>
            <div className="text-3xl font-extrabold font-mono text-[#34D399] mt-2">
              {formatCurrency(totalPaymentsReceived)}
            </div>
            <div className="text-xs text-[#9299AD] mt-2.5 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
              <span className="font-medium">100% reconciled to bank ledger</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#111625] border border-[#252D40]">
            <span className="text-sm font-semibold text-[#9299AD]">Collection Success Rate</span>
            <div className="text-3xl font-extrabold font-mono text-[#22D3EE] mt-2">
              96.4%
            </div>
            <p className="text-xs text-[#9299AD] mt-2 leading-relaxed">
              Based on rolling 90-day invoice cohorts with autonomous AI follow-up.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#151C2D]/60 border border-[#252D40] text-xs text-[#9299AD] flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#34D399] shrink-0" />
            <span className="leading-relaxed">Cryptographic idempotency keys prevent duplicate payment entry.</span>
          </div>
        </div>

        {/* Monthly Collection Trend (8 Cols) */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-[#111625] border border-[#252D40] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-[#F8FAFC]">Monthly Collection Trend</h3>
                <p className="text-xs text-[#9299AD] mt-0.5">
                  Actual collections vs monthly cash target (past 6 months).
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-2 text-[#34D399] font-semibold">
                  <span className="w-3 h-3 rounded bg-[#34D399]" />
                  <span>Collected</span>
                </span>
                <span className="flex items-center gap-2 text-[#64748B] font-semibold">
                  <span className="w-3 h-3 rounded bg-[#252D40]" />
                  <span>Target</span>
                </span>
              </div>
            </div>

            <div className="h-52 w-full">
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
                  <Bar dataKey="target" fill="#252D40" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="collected" fill="#34D399" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3.5 border-t border-[#1E2638] text-xs text-[#9299AD] flex justify-between">
            <span>October collections exceeded target by +₹70,000</span>
            <span className="font-mono font-bold text-[#22D3EE]">DSO improved: 38d → 32d</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#111625] border border-[#252D40]">
        <div className="relative w-full sm:w-88">
          <Search className="w-4 h-4 text-[#9299AD] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, receipt #, or UTR..."
            className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-10 pr-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#9299AD] focus:outline-none focus:border-[#34D399]"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-medium text-[#9299AD] whitespace-nowrap">Payment Method:</span>
          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="bg-[#151C2D] border border-[#252D40] rounded-xl px-3.5 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#34D399]"
          >
            <option value="All">All Payment Channels</option>
            <option value="NEFT/RTGS">NEFT / RTGS</option>
            <option value="UPI">UPI</option>
            <option value="Wire Transfer">Wire Transfer</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Cheque">Bank Cheque</option>
          </select>
        </div>
      </div>

      {/* Payment Transactions Table */}
      <div className="border border-[#252D40] rounded-2xl overflow-hidden bg-[#111625] shadow-card-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Receipt #</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Invoice Ref</th>
                <th className="py-3.5 px-4">Payment Date</th>
                <th className="py-3.5 px-4">Method</th>
                <th className="py-3.5 px-4">Transaction Ref (UTR)</th>
                <th className="py-3.5 px-4 text-right">Amount</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-[#151C2D]/50 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-sm text-[#22D3EE]">
                    {p.receiptNumber}
                  </td>
                  <td className="py-4 px-4 font-bold text-sm text-[#F8FAFC]">
                    {p.clientName}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-sm text-[#A78BFA]">
                    {p.invoiceNumber}
                  </td>
                  <td className="py-4 px-4 text-xs font-medium text-[#9299AD]">{formatDate(p.paymentDate)}</td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded bg-[#151C2D] border border-[#252D40] text-[#F8FAFC] text-xs font-medium">
                      {p.paymentMethod}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-[#9299AD]">
                    {p.transactionReference}
                  </td>
                  <td className="py-4 px-4 text-right font-mono font-extrabold text-sm text-[#34D399]">
                    {formatCurrency(p.amount)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button
                      onClick={() => setSelectedReceiptPayment(p)}
                      className="px-3 py-1.5 rounded-lg bg-[#151C2D] hover:bg-[#1E2638] text-[#F8FAFC] border border-[#252D40] font-bold text-xs transition-colors inline-flex items-center gap-2"
                    >
                      <Receipt className="w-3.5 h-3.5 text-[#22D3EE]" />
                      <span>Receipt</span>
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
