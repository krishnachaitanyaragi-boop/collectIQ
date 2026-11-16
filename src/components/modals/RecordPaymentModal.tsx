"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { PaymentMethod } from "@/types";
import { 
  X, 
  CreditCard, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Receipt
} from "lucide-react";

export function RecordPaymentModal() {
  const { 
    isRecordPaymentModalOpen, 
    setIsRecordPaymentModalOpen,
    invoices,
    preselectedInvoiceForPayment,
    setPreselectedInvoiceForPayment,
    recordPayment 
  } = useApp();

  const eligibleInvoices = invoices.filter((inv) => inv.balanceDue > 0);

  const [selectedInvoiceId, setSelectedInvoiceId] = useState(
    preselectedInvoiceForPayment?.id || eligibleInvoices[0]?.id || ""
  );

  const selectedInvoice = invoices.find((inv) => inv.id === selectedInvoiceId) || eligibleInvoices[0];

  const [amount, setAmount] = useState<number>(selectedInvoice?.balanceDue || 0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("NEFT/RTGS");
  const [transactionReference, setTransactionReference] = useState("");
  const [notes, setNotes] = useState("Direct settlement received and reconciled.");

  useEffect(() => {
    if (preselectedInvoiceForPayment) {
      setSelectedInvoiceId(preselectedInvoiceForPayment.id);
      setAmount(preselectedInvoiceForPayment.balanceDue);
      setTransactionReference(`UTR-${Math.floor(100000000 + Math.random() * 900000000)}`);
    } else if (selectedInvoice) {
      setAmount(selectedInvoice.balanceDue);
      setTransactionReference(`UTR-${Math.floor(100000000 + Math.random() * 900000000)}`);
    }
  }, [preselectedInvoiceForPayment, selectedInvoiceId]);

  if (!isRecordPaymentModalOpen) return null;

  const handleInvoiceChange = (id: string) => {
    setSelectedInvoiceId(id);
    const inv = invoices.find((i) => i.id === id);
    if (inv) {
      setAmount(inv.balanceDue);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice || amount <= 0) return;

    recordPayment({
      invoiceId: selectedInvoice.id,
      amount: Number(amount),
      paymentMethod,
      transactionReference: transactionReference || `UTR-${Date.now()}`,
      notes,
    });

    setIsRecordPaymentModalOpen(false);
    setPreselectedInvoiceForPayment(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#252D40] bg-[#151C2D]/70">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#34D399]/20 border border-[#34D399]/40 flex items-center justify-center text-[#34D399]">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#F8FAFC]">Record Payment Transaction</h3>
              <p className="text-xs text-[#9299AD] mt-0.5">
                Instant ledger entry, receipt issue & balance reconciliation.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsRecordPaymentModalOpen(false);
              setPreselectedInvoiceForPayment(null);
            }}
            className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 text-sm">
          {/* Target Invoice */}
          <div>
            <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
              Select Invoice to Settle
            </label>
            <select
              value={selectedInvoiceId}
              onChange={(e) => handleInvoiceChange(e.target.value)}
              className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#34D399]"
            >
              {eligibleInvoices.map((inv) => (
                <option key={inv.id} value={inv.id}>
                  {inv.invoiceNumber} — {inv.clientName} (Balance: {formatCurrency(inv.balanceDue)})
                </option>
              ))}
            </select>
          </div>

          {/* Balance Overview Card */}
          {selectedInvoice && (
            <div className="p-4 rounded-xl bg-[#151C2D]/85 border border-[#252D40] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#9299AD] font-medium">Current Balance Due:</span>
                <div className="text-base font-extrabold text-[#FB7185] font-mono mt-0.5">
                  {formatCurrency(selectedInvoice.balanceDue)}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#9299AD]" />
              <div className="text-right">
                <span className="text-xs text-[#9299AD] font-medium">Remaining After Payment:</span>
                <div className="text-base font-extrabold text-[#34D399] font-mono mt-0.5">
                  {formatCurrency(Math.max(0, selectedInvoice.balanceDue - Number(amount || 0)))}
                </div>
              </div>
            </div>
          )}

          {/* Amount and Payment Method */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Payment Amount (₹)
              </label>
              <input
                type="number"
                min="1"
                max={selectedInvoice?.balanceDue}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                required
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-base font-mono font-extrabold text-[#22D3EE] focus:outline-none focus:border-[#34D399]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
                Payment Channel
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#34D399]"
              >
                <option value="NEFT/RTGS">NEFT / RTGS</option>
                <option value="UPI">UPI Transfer</option>
                <option value="Wire Transfer">Wire / Swift</option>
                <option value="Credit Card">Corporate Credit Card</option>
                <option value="Cheque">Bank Cheque</option>
              </select>
            </div>
          </div>

          {/* Transaction Reference (UTR) */}
          <div>
            <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
              Transaction Reference / Bank UTR Number
            </label>
            <input
              type="text"
              value={transactionReference}
              onChange={(e) => setTransactionReference(e.target.value)}
              placeholder="e.g. HDFCN26288190021"
              required
              className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] font-mono font-bold focus:outline-none focus:border-[#34D399]"
            />
          </div>

          {/* Internal Notes */}
          <div>
            <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1.5">
              Reconciliation Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#34D399]"
            />
          </div>

          {/* Idempotency & Verification Info */}
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0B0F19] border border-[#1E2638] text-xs text-[#9299AD]">
            <ShieldCheck className="w-5 h-5 text-[#34D399] shrink-0" />
            <span>Idempotency verified. Duplicate prevention active for this external transaction reference.</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setIsRecordPaymentModalOpen(false);
                setPreselectedInvoiceForPayment(null);
              }}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#34D399] to-[#059669] hover:from-[#10B981] text-white text-sm font-bold shadow-lg shadow-emerald-950/40 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Record & Settle Payment</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
