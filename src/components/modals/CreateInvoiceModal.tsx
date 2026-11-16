"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { LineItem } from "@/types";
import { 
  X, 
  Plus, 
  Trash2, 
  Building2, 
  Calendar, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  UserPlus,
  Users,
  AlertCircle
} from "lucide-react";

export function CreateInvoiceModal() {
  const { 
    isCreateInvoiceModalOpen, 
    setIsCreateInvoiceModalOpen, 
    clients, 
    invoices, 
    addInvoice,
    addNewClient,
    addToast 
  } = useApp();

  const getTodayString = () => new Date().toISOString().split("T")[0];
  const getDefaultDueDate = (issue: string, terms: string) => {
    const d = new Date(issue);
    const days = terms === "Net 15" ? 15 : terms === "Net 30" ? 30 : 60;
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  };

  // Client Selection Mode: "new" (From Scratch) vs "existing"
  const [clientMode, setClientMode] = useState<"new" | "existing">("new");

  // New Client Fields (from scratch)
  const [newCompanyName, setNewCompanyName] = useState("");
  const [newContactName, setNewContactName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newCity, setNewCity] = useState("");

  // Existing Client Selection
  const [existingClientId, setExistingClientId] = useState(clients[0]?.id || "");

  // Invoice Metadata
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [issueDate, setIssueDate] = useState(getTodayString());
  const [paymentTerms, setPaymentTerms] = useState<"Net 15" | "Net 30" | "Net 60">("Net 30");
  const [dueDate, setDueDate] = useState(getDefaultDueDate(getTodayString(), "Net 30"));
  const [discountAmount, setDiscountAmount] = useState<number | string>(0);
  const [notes, setNotes] = useState("");

  // Blank line items starting completely from scratch
  const [lineItems, setLineItems] = useState<LineItem[]>([
    {
      id: `item-${Date.now()}`,
      description: "",
      quantity: 1,
      unitPrice: 0,
      taxPercent: 18,
      lineTotal: 0,
    },
  ]);

  // Reset form when modal opens
  useEffect(() => {
    if (isCreateInvoiceModalOpen) {
      const today = getTodayString();
      setClientMode("new");
      setNewCompanyName("");
      setNewContactName("");
      setNewEmail("");
      setNewPhone("");
      setNewCity("");
      setExistingClientId(clients[0]?.id || "");
      setInvoiceNumber(`INV-2026-${String(invoices.length + 101).padStart(3, "0")}`);
      setIssueDate(today);
      setPaymentTerms("Net 30");
      setDueDate(getDefaultDueDate(today, "Net 30"));
      setDiscountAmount(0);
      setNotes("");
      setLineItems([
        {
          id: `item-${Date.now()}`,
          description: "",
          quantity: 1,
          unitPrice: 0,
          taxPercent: 18,
          lineTotal: 0,
        },
      ]);
    }
  }, [isCreateInvoiceModalOpen, invoices.length, clients]);

  if (!isCreateInvoiceModalOpen) return null;

  const handleTermsChange = (terms: "Net 15" | "Net 30" | "Net 60") => {
    setPaymentTerms(terms);
    setDueDate(getDefaultDueDate(issueDate, terms));
  };

  const handleIssueDateChange = (dateVal: string) => {
    setIssueDate(dateVal);
    setDueDate(getDefaultDueDate(dateVal, paymentTerms));
  };

  const handleUpdateItem = (index: number, field: keyof LineItem, value: any) => {
    const updated = [...lineItems];
    updated[index] = { ...updated[index], [field]: value };
    const qty = Number(updated[index].quantity) || 0;
    const price = Number(updated[index].unitPrice) || 0;
    updated[index].lineTotal = Math.max(0, qty * price);
    setLineItems(updated);
  };

  const handleAddItem = () => {
    setLineItems([
      ...lineItems,
      {
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        description: "",
        quantity: 1,
        unitPrice: 0,
        taxPercent: 18,
        lineTotal: 0,
      },
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((_, i) => i !== index));
    } else {
      // If single item, reset it to blank
      setLineItems([
        {
          id: `item-${Date.now()}`,
          description: "",
          quantity: 1,
          unitPrice: 0,
          taxPercent: 18,
          lineTotal: 0,
        },
      ]);
    }
  };

  const subtotal = lineItems.reduce((acc, item) => acc + item.lineTotal, 0);
  const taxAmount = Math.round(subtotal * 0.18);
  const numericDiscount = Number(discountAmount) || 0;
  const totalAmount = Math.max(0, subtotal + taxAmount - numericDiscount);

  const handleSave = (status: "Draft" | "Sent") => {
    let targetClientId = "";
    let targetClientName = "";
    let targetClientEmail = "";

    if (clientMode === "new") {
      if (!newCompanyName.trim()) {
        addToast("Client Name Required", "Please enter the client or company name.", "warning");
        return;
      }
      if (!newEmail.trim() || !newEmail.includes("@")) {
        addToast("Valid Email Required", "Please enter a valid billing email address.", "warning");
        return;
      }

      // Create new client on the fly
      const createdClient = addNewClient({
        companyName: newCompanyName.trim(),
        contactName: newContactName.trim() || "Finance Representative",
        email: newEmail.trim(),
        phone: newPhone.trim() || "+91 98000 00000",
        billingAddress: {
          street: "Corporate Office",
          city: newCity.trim() || "Bengaluru",
          state: "Karnataka",
          pincode: "560001",
          country: "India",
        },
        paymentTermsDays: paymentTerms === "Net 15" ? 15 : paymentTerms === "Net 30" ? 30 : 60,
      });

      targetClientId = createdClient.id;
      targetClientName = createdClient.companyName;
      targetClientEmail = createdClient.email;
    } else {
      const selected = clients.find((c) => c.id === existingClientId) || clients[0];
      if (!selected) {
        addToast("Client Selection Required", "Please select a client from the directory.", "warning");
        return;
      }
      targetClientId = selected.id;
      targetClientName = selected.companyName;
      targetClientEmail = selected.email;
    }

    // Validate line items
    const validItems = lineItems.filter((item) => item.description.trim() !== "");
    if (validItems.length === 0 || subtotal <= 0) {
      addToast("Line Item Required", "Please enter at least one line item with description and price.", "warning");
      return;
    }

    addInvoice({
      invoiceNumber: invoiceNumber.trim() || `INV-2026-${String(invoices.length + 101).padStart(3, "0")}`,
      clientId: targetClientId,
      clientName: targetClientName,
      clientEmail: targetClientEmail,
      issueDate,
      dueDate,
      currency: "INR",
      subtotal,
      discountAmount: numericDiscount,
      taxAmount,
      totalAmount,
      balanceDue: totalAmount,
      paidAmount: 0,
      status,
      paymentTerms,
      lineItems: validItems,
      notes: notes.trim() || "Payment remittance due per specified terms.",
    });

    setIsCreateInvoiceModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[94vh] flex flex-col bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-[#252D40] bg-[#151C2D]/85">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B5CF6]/30 to-[#22D3EE]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#22D3EE]">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#F8FAFC]">Create Receivable Invoice</h3>
              <p className="text-sm text-[#9299AD] mt-0.5">
                Build an invoice from scratch with brand-new client or existing directory profile.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCreateInvoiceModalOpen(false)}
            className="p-2.5 rounded-xl text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Form Body */}
        <div className="p-7 overflow-y-auto space-y-7 flex-1 text-base">
          {/* Section 1: Client Selection Mode */}
          <div className="p-5 rounded-2xl bg-[#0B0F19] border border-[#252D40] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E2638] pb-3.5">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#22D3EE]" />
                <span className="text-base font-bold text-[#F8FAFC]">Client & Counterparty</span>
              </div>

              {/* Mode Switcher */}
              <div className="inline-flex rounded-xl bg-[#151C2D] p-1 border border-[#252D40]">
                <button
                  type="button"
                  onClick={() => setClientMode("new")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    clientMode === "new"
                      ? "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md"
                      : "text-[#9299AD] hover:text-[#F8FAFC]"
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>New Client (From Scratch)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setClientMode("existing")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    clientMode === "existing"
                      ? "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-md"
                      : "text-[#9299AD] hover:text-[#F8FAFC]"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Select Existing ({clients.length})</span>
                </button>
              </div>
            </div>

            {/* If New Client Mode: completely fresh inputs */}
            {clientMode === "new" && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Company / Client Name <span className="text-[#FB7185]">*</span>
                    </label>
                    <input
                      type="text"
                      value={newCompanyName}
                      onChange={(e) => setNewCompanyName(e.target.value)}
                      placeholder="e.g. Acme Innovations Corp"
                      className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] font-semibold focus:outline-none focus:border-[#22D3EE] transition-colors"
                      autoFocus
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Billing Email Address <span className="text-[#FB7185]">*</span>
                    </label>
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="e.g. accounts@acmeinnovations.com"
                      className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-3 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#22D3EE] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Contact Person
                    </label>
                    <input
                      type="text"
                      value={newContactName}
                      onChange={(e) => setNewContactName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                      City / Location
                    </label>
                    <input
                      type="text"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      placeholder="e.g. Bengaluru, KA"
                      className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#22D3EE] pt-1">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>This client will be automatically registered in your Clients Directory upon creating this invoice.</span>
                </div>
              </div>
            )}

            {/* If Existing Client Mode */}
            {clientMode === "existing" && (
              <div className="space-y-2 animate-in fade-in duration-150">
                <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                  Select Existing Client Profile
                </label>
                <select
                  value={existingClientId}
                  onChange={(e) => setExistingClientId(e.target.value)}
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-3 text-base text-[#F8FAFC] font-semibold focus:outline-none focus:border-[#22D3EE]"
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#151C2D] text-white py-2">
                      {c.companyName} ({c.email}) — Outstanding: {formatCurrency(c.outstandingBalance)}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Section 2: Invoice Reference & Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                Invoice Reference #
              </label>
              <input
                type="text"
                value={invoiceNumber}
                onChange={(e) => setInvoiceNumber(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-3 text-base text-[#F8FAFC] font-mono font-bold focus:outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                Issue Date
              </label>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => handleIssueDateChange(e.target.value)}
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-3 text-base text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                Payment Terms & Due Date
              </label>
              <div className="flex gap-2">
                <select
                  value={paymentTerms}
                  onChange={(e) => handleTermsChange(e.target.value as any)}
                  className="w-1/2 bg-[#151C2D] border border-[#252D40] rounded-xl px-3 py-3 text-sm text-[#22D3EE] font-bold focus:outline-none focus:border-[#8B5CF6]"
                >
                  <option value="Net 15">Net 15</option>
                  <option value="Net 30">Net 30</option>
                  <option value="Net 60">Net 60</option>
                </select>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-1/2 bg-[#151C2D] border border-[#252D40] rounded-xl px-3 py-3 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Line Items (Fresh from scratch) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm uppercase font-extrabold text-[#F8FAFC] tracking-wide">
                  Deliverables & Line Items
                </label>
                <p className="text-xs text-[#9299AD]">Enter products or services delivered for this invoice.</p>
              </div>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-sm text-[#22D3EE] hover:bg-[#22D3EE]/20 font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>

            <div className="border border-[#252D40] rounded-xl overflow-hidden bg-[#0B0F19]">
              <table className="w-full text-left">
                <thead className="bg-[#151C2D] border-b border-[#252D40] text-xs uppercase font-bold text-[#9299AD] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Item Description</th>
                    <th className="py-3 px-4 w-28 text-right">Qty</th>
                    <th className="py-3 px-4 w-44 text-right">Unit Price (₹)</th>
                    <th className="py-3 px-4 w-40 text-right">Total (₹)</th>
                    <th className="py-3 px-4 w-12 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#252D40]/50 text-base">
                  {lineItems.map((item, index) => (
                    <tr key={item.id} className="hover:bg-[#151C2D]/40">
                      <td className="p-3">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => handleUpdateItem(index, "description", e.target.value)}
                          placeholder="e.g. Cloud Infrastructure Setup & Consulting"
                          className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleUpdateItem(index, "quantity", Number(e.target.value))}
                          className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-3 py-2.5 text-base text-right font-mono text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          min="0"
                          step="1000"
                          value={item.unitPrice === 0 ? "" : item.unitPrice}
                          onChange={(e) => handleUpdateItem(index, "unitPrice", Number(e.target.value) || 0)}
                          placeholder="0"
                          className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-3 py-2.5 text-base text-right font-mono text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-[#F8FAFC] text-base pr-4">
                        {formatCurrency(item.lineTotal)}
                      </td>
                      <td className="p-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(index)}
                          className="text-[#9299AD] hover:text-[#FB7185] p-2 rounded-lg hover:bg-[#151C2D] transition-colors"
                          title="Remove Item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 4: Totals & Remittance Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs uppercase font-bold text-[#9299AD] tracking-wider mb-1.5">
                Payment Remittance Notes & Remarks
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Please remit payment via NEFT/RTGS to HDFC Account No: 50200012345678, IFSC: HDFC0000240..."
                className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl p-4 text-base text-[#F8FAFC] placeholder-[#64748B] leading-relaxed focus:outline-none focus:border-[#8B5CF6] resize-none"
              />
            </div>

            <div className="p-6 rounded-2xl bg-[#151C2D] border border-[#252D40] space-y-3">
              <div className="flex justify-between text-base text-[#9299AD]">
                <span>Line Items Subtotal:</span>
                <span className="font-mono font-bold text-[#F8FAFC]">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-base text-[#9299AD]">
                <span>GST (18% Standard):</span>
                <span className="font-mono font-bold text-[#F8FAFC]">{formatCurrency(taxAmount)}</span>
              </div>
              <div className="flex justify-between items-center text-base text-[#9299AD]">
                <span>Discount (₹):</span>
                <input
                  type="number"
                  min="0"
                  value={discountAmount === 0 ? "" : discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
                  placeholder="0"
                  className="w-36 bg-[#111625] border border-[#252D40] rounded-xl px-3 py-1.5 text-right text-base text-[#F8FAFC] font-mono font-bold focus:outline-none focus:border-[#22D3EE]"
                />
              </div>
              <div className="pt-4 border-t border-[#252D40] flex justify-between items-center">
                <div>
                  <span className="text-lg font-bold text-[#F8FAFC] block">Total Amount Due</span>
                  <span className="text-xs text-[#9299AD]">Including GST & discounts</span>
                </div>
                <span className="text-3xl font-extrabold text-[#22D3EE] font-mono">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between px-7 py-5 border-t border-[#252D40] bg-[#151C2D]/90">
          <button
            type="button"
            onClick={() => setIsCreateInvoiceModalOpen(false)}
            className="px-5 py-3 rounded-xl text-base font-semibold text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => handleSave("Draft")}
              className="px-6 py-3 rounded-xl border border-[#252D40] bg-[#111625] hover:bg-[#1E2638] text-base font-bold text-[#F8FAFC] transition-colors"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => handleSave("Sent")}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] hover:to-[#6D28D9] text-base font-extrabold text-white shadow-glow-violet transition-all flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[#22D3EE]" />
              <span>Issue & Send Invoice</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
