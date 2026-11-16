"use client";

import React, { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { Client } from "@/types";
import { 
  Users, 
  Search, 
  Plus, 
  Mail, 
  Phone, 
  Clock, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Building2, 
  ChevronRight, 
  Sparkles, 
  ArrowUpRight,
  TrendingDown,
  RefreshCw
} from "lucide-react";

export function ClientsPage() {
  const { 
    clients, 
    setSelectedClientForModal, 
    recalculateRisk, 
    isRecalculatingRisk,
    addToast,
    globalSearch,
    addNewClient
  } = useApp();

  const [search, setSearch] = useState("");
  const [selectedRisk, setSelectedRisk] = useState<string>("All");
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);

  // New Client Form State
  const [newCompanyName, setNewCompanyName] = useState("");
  const [newContactName, setNewContactName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newTerms, setNewTerms] = useState<number>(30);
  const [newCity, setNewCity] = useState("Bengaluru");

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      if (selectedRisk !== "All" && client.riskCategory !== selectedRisk) {
        return false;
      }
      const q = (search || globalSearch).toLowerCase().trim();
      if (q) {
        const matchesName = client.companyName.toLowerCase().includes(q);
        const matchesContact = client.contactName.toLowerCase().includes(q);
        const matchesEmail = client.email.toLowerCase().includes(q);
        if (!matchesName && !matchesContact && !matchesEmail) {
          return false;
        }
      }
      return true;
    });
  }, [clients, selectedRisk, search, globalSearch]);

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName.trim() || !newEmail.trim()) return;

    addNewClient({
      companyName: newCompanyName.trim(),
      contactName: newContactName.trim() || "Finance Lead",
      email: newEmail.trim(),
      phone: newPhone.trim() || "+91 98000 00000",
      billingAddress: {
        street: "Tech Innovation Quarter",
        city: newCity.trim() || "Bengaluru",
        state: "Karnataka",
        pincode: "560001",
        country: "India",
      },
      paymentTermsDays: newTerms,
    });

    setIsAddClientModalOpen(false);
    setNewCompanyName("");
    setNewEmail("");
    setNewContactName("");
    setNewPhone("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#1E2638]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
              Client Counterparties
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#151C2D] text-[#A78BFA] border border-[#252D40]">
              {clients.length} Active Accounts
            </span>
          </div>
          <p className="text-sm text-[#9299AD] mt-1.5 leading-relaxed">
            Maintain relationship histories, payment reliability metrics, and explainable AI risk assessments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => recalculateRisk()}
            disabled={isRecalculatingRisk}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#111625] hover:bg-[#151C2D] border border-[#252D40] text-sm font-semibold text-[#22D3EE] transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isRecalculatingRisk ? "animate-spin" : ""}`} />
            <span>Recalculate All Scores</span>
          </button>

          <button
            onClick={() => setIsAddClientModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-semibold shadow-glow-violet transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Client</span>
          </button>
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
            placeholder="Search company, contact, or email..."
            className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl pl-10 pr-3.5 py-2 text-sm text-[#F8FAFC] placeholder-[#9299AD] focus:outline-none focus:border-[#8B5CF6]"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <span className="text-sm font-medium text-[#9299AD] whitespace-nowrap">Risk Category:</span>
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="bg-[#151C2D] border border-[#252D40] rounded-xl px-3.5 py-2 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
          >
            <option value="All">All Categories</option>
            <option value="Low">Low Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="High">High Risk</option>
          </select>
        </div>
      </div>

      {/* Client Directory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredClients.map((client) => {
          const isHigh = client.riskCategory === "High";
          const isMed = client.riskCategory === "Medium";

          return (
            <div
              key={client.id}
              onClick={() => setSelectedClientForModal(client)}
              className="p-6 rounded-2xl bg-[#111625] border border-[#252D40] hover:border-[#8B5CF6]/50 shadow-card-sm hover:shadow-card-md transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge & Logo */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E2638] to-[#151C2D] border border-[#252D40] flex items-center justify-center text-base font-extrabold text-[#22D3EE] group-hover:border-[#8B5CF6]/50 transition-colors">
                      {client.companyName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors line-clamp-1">
                        {client.companyName}
                      </h3>
                      <div className="text-xs text-[#9299AD] flex items-center gap-1.5 mt-0.5">
                        <span>{client.contactName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Risk Badge */}
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0 ${
                      isHigh
                        ? "bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/40"
                        : isMed
                        ? "bg-[#FBBF24]/20 text-[#FBBF24] border border-[#FBBF24]/40"
                        : "bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/40"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {client.riskCategory} ({client.riskScore})
                  </span>
                </div>

                {/* Financial Health Numbers */}
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#0B0F19]/70 border border-[#252D40]/60 my-4 text-xs">
                  <div>
                    <span className="text-xs text-[#9299AD] uppercase font-bold">Outstanding</span>
                    <div className={`font-mono font-extrabold text-base mt-1 ${client.outstandingBalance > 0 ? "text-[#FB7185]" : "text-[#34D399]"}`}>
                      {formatCurrency(client.outstandingBalance)}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-[#9299AD] uppercase font-bold">Total Settled</span>
                    <div className="font-mono font-extrabold text-base text-[#F8FAFC] mt-1">
                      {formatCurrency(client.paidAmount)}
                    </div>
                  </div>
                </div>

                {/* Payment Delay indicator */}
                <div className="flex items-center justify-between text-xs text-[#9299AD] mb-3">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4 text-[#22D3EE]" />
                    Avg Settlement Lag:
                  </span>
                  <span className={`font-bold font-mono text-sm ${client.avgPaymentDelayDays > 15 ? "text-[#FB7185]" : client.avgPaymentDelayDays > 5 ? "text-[#FBBF24]" : "text-[#34D399]"}`}>
                    +{client.avgPaymentDelayDays} Days past terms
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3.5 border-t border-[#1E2638] flex items-center justify-between text-xs">
                <span className="text-[#9299AD] font-mono font-semibold">
                  {client.totalInvoicesCount} Invoices ({client.paidInvoicesCount} settled)
                </span>
                <span className="text-[#A78BFA] group-hover:text-[#22D3EE] font-bold flex items-center gap-1">
                  <span>Profile 360°</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Client Modal */}
      {isAddClientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#111625] border border-[#252D40] rounded-2xl shadow-2xl p-6">
            <h3 className="text-lg font-bold text-[#F8FAFC] mb-1">Onboard New Client Counterparty</h3>
            <p className="text-xs text-[#9299AD] mb-5 leading-relaxed">
              Enter official details for receivables tracking & automated reminders.
            </p>

            <form onSubmit={handleCreateClient} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  placeholder="e.g. Acme Innovations Pvt Ltd"
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">Primary Contact Person</label>
                <input
                  type="text"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="e.g. Rahul Mehta"
                  className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">Billing Email</label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="billing@company.com"
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">Default Terms</label>
                  <select
                    value={newTerms}
                    onChange={(e) => setNewTerms(Number(e.target.value))}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  >
                    <option value={15}>Net 15 (15 Days)</option>
                    <option value={30}>Net 30 (30 Days)</option>
                    <option value={60}>Net 60 (60 Days)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#9299AD] uppercase mb-1">City / Region</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full bg-[#151C2D] border border-[#252D40] rounded-xl px-4 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddClientModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#9299AD] hover:text-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white text-sm font-bold shadow-glow-violet"
                >
                  Save Counterparty
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
