"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { 
  X, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldAlert, 
  Clock, 
  CreditCard, 
  Receipt, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles,
  RefreshCw
} from "lucide-react";

export function ClientProfileModal() {
  const { 
    selectedClientForModal, 
    setSelectedClientForModal,
    invoices,
    payments,
    recalculateRisk,
    isRecalculatingRisk,
    setIsCreateInvoiceModalOpen,
    setIsRecordPaymentModalOpen,
    setPreselectedInvoiceForPayment
  } = useApp();

  const [activeTab, setActiveTab] = useState<"overview" | "invoices" | "payments">("overview");

  if (!selectedClientForModal) return null;

  const client = selectedClientForModal;
  const clientInvoices = invoices.filter((i) => i.clientId === client.id);
  const clientPayments = payments.filter((p) => p.clientId === client.id);

  const isHighRisk = client.riskCategory === "High";
  const isMedRisk = client.riskCategory === "Medium";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-[#252D40] bg-[#151C2D]/70">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E2638] to-[#151C2D] border border-[#252D40] flex items-center justify-center text-[#22D3EE] font-bold text-lg shrink-0">
              {client.companyName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-[#F8FAFC]">{client.companyName}</h3>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    isHighRisk
                      ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/40"
                      : isMedRisk
                      ? "bg-[#FBBF24]/20 text-[#FBBF24] border border-[#FBBF24]/40"
                      : "bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/40"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current" />
                  {client.riskCategory} Risk ({client.riskScore}/100)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#9299AD] mt-2">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#22D3EE]" /> {client.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#22D3EE]" /> {client.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#A78BFA]" /> Terms: Net {client.paymentTermsDays}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => recalculateRisk(client.id)}
              disabled={isRecalculatingRisk}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#151C2D] border border-[#252D40] text-sm font-semibold text-[#22D3EE] hover:bg-[#1E2638] transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isRecalculatingRisk ? "animate-spin" : ""}`} />
              <span>Calibrate Risk</span>
            </button>
            <button
              onClick={() => setSelectedClientForModal(null)}
              className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-6 px-6 border-b border-[#252D40] bg-[#0B0F19] text-sm">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-3.5 font-semibold border-b-2 transition-all ${
              activeTab === "overview"
                ? "border-[#8B5CF6] text-[#F8FAFC]"
                : "border-transparent text-[#9299AD] hover:text-[#F8FAFC]"
            }`}
          >
            Client Intelligence & Risk
          </button>
          <button
            onClick={() => setActiveTab("invoices")}
            className={`py-3.5 font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === "invoices"
                ? "border-[#8B5CF6] text-[#F8FAFC]"
                : "border-transparent text-[#9299AD] hover:text-[#F8FAFC]"
            }`}
          >
            Invoices ({clientInvoices.length})
          </button>
          <button
            onClick={() => setActiveTab("payments")}
            className={`py-3.5 font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === "payments"
                ? "border-[#8B5CF6] text-[#F8FAFC]"
                : "border-transparent text-[#9299AD] hover:text-[#F8FAFC]"
            }`}
          >
            Payment History ({clientPayments.length})
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Financial Stats Bento */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-[#151C2D] border border-[#252D40]">
                  <span className="text-xs font-medium text-[#9299AD]">Total Invoiced</span>
                  <div className="text-lg font-bold text-[#F8FAFC] font-mono mt-1">
                    {formatCurrency(client.totalInvoiced)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#151C2D] border border-[#252D40]">
                  <span className="text-xs font-medium text-[#9299AD]">Outstanding Balance</span>
                  <div className={`text-lg font-bold font-mono mt-1 ${client.outstandingBalance > 0 ? "text-[#FB7185]" : "text-[#34D399]"}`}>
                    {formatCurrency(client.outstandingBalance)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#151C2D] border border-[#252D40]">
                  <span className="text-xs font-medium text-[#9299AD]">Total Paid</span>
                  <div className="text-lg font-bold text-[#34D399] font-mono mt-1">
                    {formatCurrency(client.paidAmount)}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#151C2D] border border-[#252D40]">
                  <span className="text-xs font-medium text-[#9299AD]">Avg Payment Lag</span>
                  <div className="text-lg font-bold text-[#22D3EE] font-mono mt-1">
                    +{client.avgPaymentDelayDays} Days
                  </div>
                </div>
              </div>

              {/* Explainable AI Risk Factor Weights (FR-11 / 7.6) */}
              <div className="p-5 rounded-2xl bg-[#151C2D] border border-[#252D40] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                    <h4 className="text-base font-bold text-[#F8FAFC]">Explainable AI Risk Decomposition</h4>
                  </div>
                  <span className="text-xs text-[#22D3EE] font-mono bg-[#22D3EE]/10 px-2.5 py-1 rounded-md border border-[#22D3EE]/30">
                    Model: Heuristic v2.4 (Gemini Co-pilot)
                  </span>
                </div>

                <p className="text-sm text-[#CBD5E1] leading-relaxed bg-[#111625] p-3.5 rounded-xl border border-[#252D40]/60">
                  {client.riskFactors.explanation}
                </p>

                {/* Weighted Factor Progress Bars */}
                <div className="space-y-3.5 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-[#F8FAFC]">1. Average Payment Delay (30% weight)</span>
                      <span className="text-[#9299AD] font-mono">+{client.avgPaymentDelayDays}d ({client.riskFactors.averagePaymentDelay}/30 pts)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#111625] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#FB7185] rounded-full"
                        style={{ width: `${(client.riskFactors.averagePaymentDelay / 30) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-[#F8FAFC]">2. Overdue Invoice Ratio (25% weight)</span>
                      <span className="text-[#9299AD] font-mono">{client.riskFactors.overdueRatio}/25 pts</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#111625] overflow-hidden">
                      <div
                        className="h-full bg-[#FB7185] rounded-full"
                        style={{ width: `${(client.riskFactors.overdueRatio / 25) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-[#F8FAFC]">3. Payment Consistency (20% weight)</span>
                      <span className="text-[#9299AD] font-mono">{client.riskFactors.paymentConsistency}/20 pts</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#111625] overflow-hidden">
                      <div
                        className="h-full bg-[#22D3EE] rounded-full"
                        style={{ width: `${(client.riskFactors.paymentConsistency / 20) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-[#F8FAFC]">4. Outstanding Exposure (15% weight)</span>
                      <span className="text-[#9299AD] font-mono">{client.riskFactors.outstandingExposure}/15 pts</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#111625] overflow-hidden">
                      <div
                        className="h-full bg-[#FBBF24] rounded-full"
                        style={{ width: `${(client.riskFactors.outstandingExposure / 15) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1.5">
                      <span className="text-[#F8FAFC]">5. Missed Deadlines Frequency (10% weight)</span>
                      <span className="text-[#9299AD] font-mono">{client.riskFactors.missedDeadlines}/10 pts</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#111625] overflow-hidden">
                      <div
                        className="h-full bg-[#A78BFA] rounded-full"
                        style={{ width: `${(client.riskFactors.missedDeadlines / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Billing Address Details */}
              <div className="p-4 rounded-xl bg-[#151C2D] border border-[#252D40] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#9299AD]" />
                  <div>
                    <span className="text-xs text-[#9299AD] uppercase font-bold tracking-wider">Registered Billing Address</span>
                    <div className="text-sm font-medium text-[#F8FAFC] mt-0.5">
                      {client.billingAddress.street}, {client.billingAddress.city}, {client.billingAddress.state} - {client.billingAddress.pincode}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-[#22D3EE] font-mono">India Registered</span>
              </div>
            </div>
          )}

          {activeTab === "invoices" && (
            <div className="space-y-3">
              <div className="border border-[#252D40] rounded-xl overflow-hidden bg-[#0B0F19]">
                <table className="w-full text-left">
                  <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Invoice #</th>
                      <th className="py-3 px-4">Due Date</th>
                      <th className="py-3 px-4 text-right">Total</th>
                      <th className="py-3 px-4 text-right">Balance Due</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#252D40]/60 text-sm">
                    {clientInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-[#151C2D]/40">
                        <td className="py-3 px-4 font-mono font-semibold text-[#F8FAFC]">
                          {inv.invoiceNumber}
                        </td>
                        <td className="py-3 px-4 text-[#9299AD]">{formatDate(inv.dueDate)}</td>
                        <td className="py-3 px-4 text-right font-mono text-[#F8FAFC]">
                          {formatCurrency(inv.totalAmount)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold text-[#FB7185]">
                          {formatCurrency(inv.balanceDue)}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                              inv.status === "Paid"
                                ? "bg-[#34D399]/20 text-[#34D399]"
                                : inv.status === "Overdue"
                                ? "bg-[#FB7185]/20 text-[#FB7185]"
                                : "bg-[#22D3EE]/20 text-[#22D3EE]"
                            }`}
                          >
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {inv.balanceDue > 0 && (
                            <button
                              onClick={() => {
                                setSelectedClientForModal(null);
                                setPreselectedInvoiceForPayment(inv);
                                setIsRecordPaymentModalOpen(true);
                              }}
                              className="px-3 py-1 rounded bg-[#34D399]/20 hover:bg-[#34D399]/30 text-[#34D399] font-semibold text-xs transition-colors"
                            >
                              Settle
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="space-y-3">
              {clientPayments.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#9299AD] bg-[#0B0F19] rounded-xl border border-[#252D40]">
                  No payment records found for this client.
                </div>
              ) : (
                <div className="border border-[#252D40] rounded-xl overflow-hidden bg-[#0B0F19]">
                  <table className="w-full text-left">
                    <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Receipt #</th>
                        <th className="py-3 px-4">Invoice Ref</th>
                        <th className="py-3 px-4">Payment Date</th>
                        <th className="py-3 px-4">Method</th>
                        <th className="py-3 px-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#252D40]/60 text-sm">
                      {clientPayments.map((p) => (
                        <tr key={p.id} className="hover:bg-[#151C2D]/40">
                          <td className="py-3 px-4 font-mono font-semibold text-[#22D3EE]">
                            {p.receiptNumber}
                          </td>
                          <td className="py-3 px-4 text-[#F8FAFC]">{p.invoiceNumber}</td>
                          <td className="py-3 px-4 text-[#9299AD]">{formatDate(p.paymentDate)}</td>
                          <td className="py-3 px-4 text-[#9299AD]">{p.paymentMethod}</td>
                          <td className="py-3 px-4 text-right font-mono font-bold text-[#34D399]">
                            {formatCurrency(p.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
