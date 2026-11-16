"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Search, 
  Calendar, 
  Bell, 
  HelpCircle, 
  Plus, 
  ChevronRight, 
  ChevronDown, 
  Sparkles, 
  Check, 
  CreditCard,
  Receipt,
  Users,
  ShieldCheck,
  AlertTriangle,
  X,
  LogOut,
  User,
  UserCheck
} from "lucide-react";

export function TopNavbar() {
  const { 
    activeNav, 
    setActiveNav, 
    sidebarCollapsed,
    globalSearch,
    setGlobalSearch,
    dateRange,
    setDateRange,
    setIsCreateInvoiceModalOpen,
    setIsRecordPaymentModalOpen,
    kpis,
    activities,
    currentUser,
    logout,
    teamMembers,
    switchUser,
    addToast
  } = useApp();

  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const dateOptions = [
    "Today",
    "Last 7 Days",
    "Last 30 Days",
    "This Quarter",
    "Year to Date",
    "All Time"
  ];

  const navTitles: Record<string, string> = {
    overview: "Overview Dashboard",
    invoices: "Invoices & Receivables",
    clients: "Client Relationships",
    payments: "Payment Transactions",
    analytics: "Financial Analytics",
    "ai-collections": "AI Collections Agent",
    "risk-intelligence": "Risk Intelligence",
    "automation-rules": "Automation Rules",
    team: "Team & Permissions",
    "activity-logs": "Activity Logs & Audit",
    settings: "Workspace Settings",
  };

  return (
    <header
      className={`fixed top-0 right-0 z-30 h-16 border-b border-[#1E2638] bg-[#080B14]/85 backdrop-blur-xl transition-all duration-300 flex items-center justify-between px-6 ${
        sidebarCollapsed ? "left-[76px]" : "left-[280px]"
      }`}
    >
      {/* Left: Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        <span 
          onClick={() => setActiveNav("overview")}
          className="text-[#9299AD] hover:text-[#F8FAFC] cursor-pointer font-medium transition-colors"
        >
          CollectIQ
        </span>
        <ChevronRight className="w-4 h-4 text-[#64748B]" />
        <span className="text-[#F8FAFC] font-semibold tracking-tight">
          {navTitles[activeNav] || activeNav}
        </span>
      </div>

      {/* Center: Global Search Bar */}
      <div className="relative max-w-md w-full mx-6 hidden md:block">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#9299AD] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search invoices, clients, UTR references..."
            className="w-full bg-[#111625] border border-[#252D40] rounded-xl pl-10 pr-12 py-2 text-sm text-[#F8FAFC] placeholder-[#9299AD] focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]/50 transition-all"
          />
          {globalSearch ? (
            <button
              onClick={() => setGlobalSearch("")}
              className="absolute right-3.5 text-[#9299AD] hover:text-[#F8FAFC]"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="absolute right-3 px-1.5 py-0.5 text-xs text-[#9299AD] bg-[#151C2D] border border-[#252D40] rounded font-mono pointer-events-none">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Date Range Selector */}
        <div className="relative">
          <button
            onClick={() => setDateMenuOpen(!dateMenuOpen)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111625] border border-[#252D40] text-sm font-medium text-[#F8FAFC] hover:bg-[#151C2D] transition-colors"
          >
            <Calendar className="w-4 h-4 text-[#22D3EE]" />
            <span className="hidden sm:inline">{dateRange}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#9299AD]" />
          </button>

          {dateMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 p-1.5 bg-[#151C2D] border border-[#252D40] rounded-xl shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95">
              <div className="text-xs font-bold text-[#9299AD] uppercase px-3 py-1.5">
                Timeframe
              </div>
              {dateOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    setDateRange(opt);
                    setDateMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
                >
                  <span>{opt}</span>
                  {dateRange === opt && <Check className="w-4 h-4 text-[#22D3EE]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2.5 rounded-xl bg-[#111625] border border-[#252D40] text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D] transition-colors"
            title="Notifications & AI Alerts"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FB7185] ring-2 ring-[#080B14] animate-pulse" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-88 p-2.5 bg-[#151C2D] border border-[#252D40] rounded-2xl shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#252D40]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                  <span className="text-sm font-bold text-[#F8FAFC]">AI Alerts & Activity</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#A78BFA] font-bold">
                  {kpis.pendingApprovals} pending
                </span>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[#252D40]/50 py-1">
                {activities.slice(0, 4).map((act) => (
                  <div 
                    key={act.id} 
                    onClick={() => {
                      setNotificationsOpen(false);
                      setActiveNav(act.type === "approval_requested" || act.type === "reminder_drafted" ? "ai-collections" : "activity-logs");
                    }}
                    className="p-3 hover:bg-[#1E2638]/70 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {act.type === "risk_detected" ? (
                          <AlertTriangle className="w-4 h-4 text-[#FB7185]" />
                        ) : act.type === "payment_recorded" ? (
                          <CreditCard className="w-4 h-4 text-[#34D399]" />
                        ) : (
                          <Sparkles className="w-4 h-4 text-[#22D3EE]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                          {act.title}
                        </div>
                        <div className="text-xs text-[#9299AD] line-clamp-2 mt-0.5 leading-relaxed">
                          {act.description}
                        </div>
                        <div className="text-xs text-[#64748B] mt-1 font-mono">
                          {act.timestamp}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-1 border-t border-[#252D40] mt-1">
                <button
                  onClick={() => {
                    setNotificationsOpen(false);
                    setActiveNav("activity-logs");
                  }}
                  className="w-full text-center text-xs text-[#22D3EE] font-bold py-2 hover:underline"
                >
                  View Complete Audit Trail
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Help Icon */}
        <button
          onClick={() => setActiveNav("settings")}
          className="p-2.5 rounded-xl bg-[#111625] border border-[#252D40] text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D] transition-colors hidden sm:block"
          title="Platform Docs & Settings"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Record Payment Quick Button */}
        <button
          onClick={() => {
            if (currentUser?.role === "Viewer") {
              addToast(
                "Action Restricted",
                "Viewer role has read-only access. Switch to Accountant or Finance Manager to settle balances.",
                "warning"
              );
              return;
            }
            setIsRecordPaymentModalOpen(true);
          }}
          className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111625] hover:bg-[#151C2D] text-[#34D399] border border-[#34D399]/30 text-sm font-semibold transition-all hover:border-[#34D399]/60"
        >
          <CreditCard className="w-4 h-4" />
          <span>Record Payment</span>
        </button>

        {/* Primary Action: Create Invoice */}
        <button
          onClick={() => {
            if (currentUser?.role === "Viewer") {
              addToast(
                "Action Restricted",
                "Viewer role has read-only access. Switch to Accountant or Finance Manager to issue invoices.",
                "warning"
              );
              return;
            }
            setIsCreateInvoiceModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-[#7C3AED] text-white text-sm font-semibold shadow-glow-violet transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create Invoice</span>
        </button>

        {/* User Profile Avatar Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-xl bg-[#111625] border border-[#252D40] hover:border-[#8B5CF6]/50 transition-all group"
            title={`${currentUser?.name || "User"} (${currentUser?.role || "Staff"})`}
          >
            <div className="relative">
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"}
                alt={currentUser?.name || "User"}
                className="w-8 h-8 rounded-full object-cover border border-[#8B5CF6]/40 group-hover:scale-105 transition-transform"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#34D399] ring-2 ring-[#111625]" />
            </div>
            <div className="hidden xl:block text-left">
              <div className="text-xs font-bold text-[#F8FAFC] leading-none">
                {currentUser?.name ? currentUser.name.split(" ")[0] : "User"}
              </div>
              <div className="text-[10px] text-[#A78BFA] font-medium leading-tight mt-0.5">
                {currentUser?.role || "Finance"}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#9299AD] group-hover:text-[#F8FAFC] transition-colors" />
          </button>

          {profileMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-[#151C2D] border border-[#252D40] rounded-2xl shadow-2xl backdrop-blur-xl z-50 p-2 animate-in fade-in zoom-in-95">
              {/* Profile Header */}
              <div className="p-3 border-b border-[#252D40] flex items-center gap-3">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"}
                  alt={currentUser?.name || "User"}
                  className="w-10 h-10 rounded-full object-cover border border-[#8B5CF6]/50"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-[#F8FAFC] truncate">
                    {currentUser?.name || "Finance Executive"}
                  </div>
                  <div className="text-xs text-[#9299AD] truncate">
                    {currentUser?.email || "user@collectiq.fin"}
                  </div>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30">
                    {currentUser?.role || "Staff"}
                  </span>
                </div>
              </div>

              {/* Fast Switch User Role Menu */}
              <div className="py-2 border-b border-[#252D40]">
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9299AD]">
                  Switch Role / Persona (Demo)
                </div>
                <div className="space-y-1 mt-1">
                  {teamMembers.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        switchUser(m.id);
                        setProfileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-left transition-colors ${
                        currentUser?.id === m.id
                          ? "bg-[#1E2638] text-[#22D3EE]"
                          : "text-[#9299AD] hover:bg-[#1E2638]/60 hover:text-[#F8FAFC]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <img src={m.avatar} alt={m.name} className="w-5 h-5 rounded-full object-cover" />
                        <span>{m.name}</span>
                      </div>
                      <span className="text-[10px] text-[#A78BFA] font-mono">{m.role}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-1.5 space-y-1">
                <button
                  onClick={() => {
                    setProfileMenuOpen(false);
                    setActiveNav("settings");
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#1E2638] transition-colors"
                >
                  <UserCheck className="w-4 h-4 text-[#22D3EE]" />
                  <span>Workspace & Profile Settings</span>
                </button>
                <button
                  onClick={() => {
                    setProfileMenuOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#FB7185] hover:bg-[#FB7185]/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out of CollectIQ</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
