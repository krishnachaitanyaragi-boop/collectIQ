"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Invoice, InvoiceStatus } from "@/types";
import { 
  Receipt, 
  Search, 
  Plus, 
  Filter, 
  CreditCard, 
  Send, 
  Eye, 
  MoreHorizontal, 
  ArrowUpDown, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Download,
  Trash2,
  X
} from "lucide-react";

export function InvoicesPage() {
  const { 
    invoices, 
    clients, 
    setIsCreateInvoiceModalOpen, 
    setIsRecordPaymentModalOpen, 
    setPreselectedInvoiceForPayment,
    setSelectedClientForModal,
    addToast,
    globalSearch
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>("All");
  const [localSearch, setLocalSearch] = useState("");
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>("All");
  const [selectedInvoiceForDrawer, setSelectedInvoiceForDrawer] = useState<Invoice | null>(null);

  const statusTabs = ["All", "Overdue", "Sent", "Partially Paid", "Paid", "Draft"];

  // Filter invoices
  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      // Tab filter
      if (activeTab !== "All" && inv.status !== activeTab) {
        return false;
      }

      // Risk filter
      if (selectedRiskFilter !== "All" && inv.riskLevel !== selectedRiskFilter) {
        return false;
      }

      // Search query
      const query = (localSearch || globalSearch).toLowerCase().trim();
      if (query) {
        const matchesNumber = inv.invoiceNumber.toLowerCase().includes(query);
        const matchesClient = inv.clientName.toLowerCase().includes(query);
        const matchesEmail = inv.clientEmail.toLowerCase().includes(query);
        if (!matchesNumber && !matchesClient && !matchesEmail) {
          return false;
        }
      }

      return true;
    });
  }, [invoices, activeTab, selectedRiskFilter, localSearch, globalSearch]);

  const handleExportCSV = () => {
    const headers = "Invoice Number,Client,Issue Date,Due Date,Total Amount,Balance Due,Status,Risk\n";
    const rows = filteredInvoices
      .map(
        (i) =>
          `"${i.invoiceNumber}","${i.clientName}","${i.issueDate}","${i.dueDate}",${i.totalAmount},${i.balanceDue},"${i.status}","${i.riskLevel}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CollectIQ_Invoices_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    addToast("Export Successful", "Invoices ledger downloaded as CSV.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Invoices & Receivables
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#151C2D] text-[#A78BFA] border border-[#252D40]">
              {invoices.length} Total Records
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Track issued, overdue, and settled invoices with automated reconciliation.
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
            onClick={() => setIsCreateInvoiceModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-semibold shadow-glow-violet transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>
        </div>
      </div>

      {/* Tabs & Search Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#111625] border border-[#252D40]">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {statusTabs.map((tab) => {
            const count =
              tab === "All"
                ? invoices.length
                : invoices.filter((i) => i.status === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? "bg-[#1A2236] text-[#22D3EE] border border-[#22D3EE]/30 shadow-sm"
                    : "text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D]"
                }`}
              >
                <span>{tab}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#151C2D] text-[#A78BFA] font-bold">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Risk Filter */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-[#9299AD] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search invoice or client..."
              className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-10 pr-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#9299AD] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>

          <select
            value={selectedRiskFilter}
            onChange={(e) => setSelectedRiskFilter(e.target.value)}
            className="bg-[#151C2D] border border-[#252D40] rounded-xl px-3.5 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          >
            <option value="All">All Risk Levels</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="border border-[#252D40] rounded-2xl overflow-hidden bg-[#111625] shadow-card-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Invoice #</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Issue Date</th>
                <th className="py-3.5 px-4">Due Date</th>
                <th className="py-3.5 px-4 text-right">Amount</th>
                <th className="py-3.5 px-4 text-right">Balance Due</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-center">Risk</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252D40]/60">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-14 text-center text-[#9299AD]">
                    <div className="flex flex-col items-center justify-center gap-2.5">
                      <Receipt className="w-10 h-10 text-[#64748B]" />
                      <p className="text-base font-bold text-[#F8FAFC]">No invoices match your filter</p>
                      <p className="text-sm text-[#9299AD]">
                        Try clearing search terms or selecting another status tab.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => {
                  const client = clients.find((c) => c.id === inv.clientId);
                  const isPaid = inv.status === "Paid";
                  const isOverdue = inv.status === "Overdue";

                  return (
                    <tr key={inv.id} className="hover:bg-[#151C2D]/50 transition-colors">
                      {/* Invoice ID */}
                      <td className="py-4 px-4 font-mono font-bold text-sm text-[#A78BFA]">
                        <span
                          onClick={() => setSelectedInvoiceForDrawer(inv)}
                          className="hover:text-[#22D3EE] cursor-pointer"
                        >
                          {inv.invoiceNumber}
                        </span>
                      </td>

                      {/* Client */}
                      <td className="py-4 px-4">
                        <div
                          onClick={() => client && setSelectedClientForModal(client)}
                          className="font-bold text-sm text-[#F8FAFC] hover:text-[#22D3EE] cursor-pointer"
                        >
                          {inv.clientName}
                        </div>
                        <div className="text-xs text-[#9299AD] mt-0.5">{inv.clientEmail}</div>
                      </td>

                      {/* Issue Date */}
                      <td className="py-4 px-4 text-xs font-medium text-[#9299AD]">{formatDate(inv.issueDate)}</td>

                      {/* Due Date & Overdue Tag */}
                      <td className="py-4 px-4">
                        <div className="text-xs font-semibold text-[#F8FAFC]">{formatDate(inv.dueDate)}</div>
                        {inv.daysOverdue > 0 && !isPaid && (
                          <div className="text-xs font-mono font-bold text-[#FB7185] mt-0.5">
                            +{inv.daysOverdue}d overdue
                          </div>
                        )}
                      </td>

                      {/* Total Amount */}
                      <td className="py-4 px-4 text-right font-mono font-bold text-sm text-[#F8FAFC]">
                        {formatCurrency(inv.totalAmount)}
                      </td>

                      {/* Balance Due */}
                      <td className="py-4 px-4 text-right font-mono font-extrabold text-sm">
                        <span
                          className={
                            inv.balanceDue > 0
                              ? isOverdue
                                ? "text-[#FB7185]"
                                : "text-[#22D3EE]"
                              : "text-[#34D399]"
                          }
                        >
                          {formatCurrency(inv.balanceDue)}
                        </span>
                      </td>

                      {/* Status Pill */}
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                            isPaid
                              ? "bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/40"
                              : isOverdue
                              ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/40"
                              : inv.status === "Partially Paid"
                              ? "bg-[#FBBF24]/20 text-[#FBBF24] border border-[#FBBF24]/40"
                              : inv.status === "Draft"
                              ? "bg-[#64748B]/20 text-[#9299AD] border border-[#64748B]/40"
                              : "bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/40"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          {inv.status}
                        </span>
                      </td>

                      {/* Risk */}
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-bold ${
                            inv.riskLevel === "High"
                              ? "bg-[#FB7185]/20 text-[#FB7185]"
                              : inv.riskLevel === "Medium"
                              ? "bg-[#FBBF24]/20 text-[#FBBF24]"
                              : "bg-[#34D399]/20 text-[#34D399]"
                          }`}
                        >
                          {inv.riskLevel}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedInvoiceForDrawer(inv)}
                            className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
                            title="Inspect Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {inv.balanceDue > 0 && (
                            <button
                              onClick={() => {
                                setPreselectedInvoiceForPayment(inv);
                                setIsRecordPaymentModalOpen(true);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#34D399]/15 hover:bg-[#34D399]/25 text-[#34D399] border border-[#34D399]/30 font-bold text-xs transition-colors flex items-center gap-1.5"
                            >
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>Settle</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Details Slide-Over Drawer */}
      {selectedInvoiceForDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-end p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl h-full max-h-[92vh] flex flex-col bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl overflow-hidden">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#252D40] bg-[#151C2D]/70">
              <div>
                <h3 className="text-lg font-bold text-[#F8FAFC] flex items-center gap-2.5">
                  <span>{selectedInvoiceForDrawer.invoiceNumber}</span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                      selectedInvoiceForDrawer.status === "Paid"
                        ? "bg-[#34D399]/20 text-[#34D399]"
                        : "bg-[#FB7185]/20 text-[#FB7185]"
                    }`}
                  >
                    {selectedInvoiceForDrawer.status}
                  </span>
                </h3>
                <p className="text-xs text-[#9299AD] mt-0.5">Issued to {selectedInvoiceForDrawer.clientName}</p>
              </div>

              <button
                onClick={() => setSelectedInvoiceForDrawer(null)}
                className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
              {/* Amounts summary */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#151C2D] border border-[#252D40]">
                <div>
                  <span className="text-xs text-[#9299AD]">Total Invoice Amount:</span>
                  <div className="text-lg font-mono font-extrabold text-[#F8FAFC] mt-0.5">
                    {formatCurrency(selectedInvoiceForDrawer.totalAmount)}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-[#9299AD]">Current Balance Due:</span>
                  <div className="text-lg font-mono font-extrabold text-[#FB7185] mt-0.5">
                    {formatCurrency(selectedInvoiceForDrawer.balanceDue)}
                  </div>
                </div>
              </div>

              {/* Dates & Terms */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#0B0F19] border border-[#252D40]">
                <div>
                  <span className="text-xs text-[#9299AD] uppercase font-bold">Issue Date</span>
                  <div className="text-sm font-semibold text-[#F8FAFC] mt-1">{formatDate(selectedInvoiceForDrawer.issueDate)}</div>
                </div>
                <div>
                  <span className="text-xs text-[#9299AD] uppercase font-bold">Due Date</span>
                  <div className="text-sm font-semibold text-[#F8FAFC] mt-1">{formatDate(selectedInvoiceForDrawer.dueDate)}</div>
                </div>
                <div>
                  <span className="text-xs text-[#9299AD] uppercase font-bold">Terms</span>
                  <div className="text-sm font-bold text-[#22D3EE] mt-1">{selectedInvoiceForDrawer.paymentTerms}</div>
                </div>
              </div>

              {/* Deliverables / Line items */}
              <div>
                <span className="block text-xs font-bold text-[#F8FAFC] uppercase tracking-wider mb-2.5">
                  Line Items ({selectedInvoiceForDrawer.lineItems.length})
                </span>
                <div className="border border-[#252D40] rounded-xl overflow-hidden bg-[#0B0F19]">
                  <table className="w-full text-left">
                    <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD]">
                      <tr>
                        <th className="py-2.5 px-3.5">Description</th>
                        <th className="py-2.5 px-3.5 text-right">Qty</th>
                        <th className="py-2.5 px-3.5 text-right">Rate</th>
                        <th className="py-2.5 px-3.5 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#252D40]/50 text-sm">
                      {selectedInvoiceForDrawer.lineItems.map((item) => (
                        <tr key={item.id}>
                          <td className="p-3 text-[#F8FAFC] font-medium">{item.description}</td>
                          <td className="p-3 text-right text-[#9299AD] font-mono">{item.quantity}</td>
                          <td className="p-3 text-right font-mono text-[#9299AD]">{formatCurrency(item.unitPrice)}</td>
                          <td className="p-3 text-right font-mono font-bold text-[#F8FAFC]">{formatCurrency(item.lineTotal)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Notes */}
              {selectedInvoiceForDrawer.notes && (
                <div className="p-4 rounded-xl bg-[#151C2D] border border-[#252D40]">
                  <span className="text-xs text-[#9299AD] uppercase font-bold">Remittance Notes</span>
                  <p className="text-sm text-[#F8FAFC] mt-1.5 leading-relaxed">{selectedInvoiceForDrawer.notes}</p>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="flex items-center justify-between p-5 border-t border-[#252D40] bg-[#151C2D]/80">
              <button
                onClick={() => setSelectedInvoiceForDrawer(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC]"
              >
                Close
              </button>

              {selectedInvoiceForDrawer.balanceDue > 0 && (
                <button
                  onClick={() => {
                    const inv = selectedInvoiceForDrawer;
                    setSelectedInvoiceForDrawer(null);
                    setPreselectedInvoiceForPayment(inv);
                    setIsRecordPaymentModalOpen(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#34D399] to-[#059669] text-white text-sm font-bold shadow-lg shadow-emerald-950/40"
                >
                  Record Payment ({formatCurrency(selectedInvoiceForDrawer.balanceDue)})
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
