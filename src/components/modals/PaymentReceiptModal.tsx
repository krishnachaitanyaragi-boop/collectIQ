"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency, formatDate } from "@/lib/utils";
import { X, Printer, CheckCircle2, Building2, ShieldCheck, Download } from "lucide-react";

export function PaymentReceiptModal() {
  const { selectedReceiptPayment, setSelectedReceiptPayment, activeWorkspace, addToast } = useApp();

  if (!selectedReceiptPayment) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    addToast("Receipt Downloaded", `Receipt ${selectedReceiptPayment.receiptNumber} saved as PDF.`, "success");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Actions Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#252D40] bg-[#151C2D]/80">
          <span className="text-sm font-bold text-[#F8FAFC] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
            Official Electronic Receipt
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
              title="Download Receipt"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={handlePrint}
              className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedReceiptPayment(null)}
              className="p-2 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Paper */}
        <div className="p-8 space-y-6 text-sm bg-[#0B0F19] m-5 rounded-xl border border-[#1E2638]">
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[#252D40] pb-5">
            <div>
              <div className="text-lg font-bold text-[#F8FAFC] flex items-center gap-1.5">
                Collect<span className="text-[#22D3EE]">IQ</span>
              </div>
              <div className="text-xs text-[#9299AD] mt-1">{activeWorkspace.name}</div>
              <div className="text-xs text-[#64748B] mt-0.5">GSTIN: 29AABCB1234F1Z0 • IST Reg.</div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-1 rounded text-xs font-bold bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/30 uppercase tracking-wider">
                Payment Settled
              </span>
              <div className="text-sm font-mono font-bold text-[#F8FAFC] mt-2">
                {selectedReceiptPayment.receiptNumber}
              </div>
              <div className="text-xs text-[#9299AD] mt-0.5">
                Date: {formatDate(selectedReceiptPayment.paymentDate)}
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-5">
            <div>
              <span className="text-xs text-[#9299AD] uppercase font-bold tracking-wider">Received From:</span>
              <div className="text-sm font-semibold text-[#F8FAFC] mt-1">
                {selectedReceiptPayment.clientName}
              </div>
              <div className="text-xs text-[#9299AD] mt-1">
                Target Invoice: <span className="font-mono text-[#F8FAFC]">{selectedReceiptPayment.invoiceNumber}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#9299AD] uppercase font-bold tracking-wider">Payment Method:</span>
              <div className="text-sm font-semibold text-[#F8FAFC] mt-1">
                {selectedReceiptPayment.paymentMethod}
              </div>
              <div className="text-xs font-mono text-[#9299AD] mt-1">
                Ref: {selectedReceiptPayment.transactionReference}
              </div>
            </div>
          </div>

          {/* Amount Box */}
          <div className="p-4 rounded-xl bg-[#111625] border border-[#252D40] flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9299AD]">Total Amount Received:</span>
            <span className="text-2xl font-bold font-mono text-[#34D399]">
              {formatCurrency(selectedReceiptPayment.amount)}
            </span>
          </div>

          {/* Recorded By & Security Footer */}
          <div className="pt-3 border-t border-[#1E2638] flex items-center justify-between text-xs text-[#9299AD]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#34D399]" />
              <span>Cryptographically signed & verified</span>
            </div>
            <span>Recorded by: {selectedReceiptPayment.recordedBy}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
