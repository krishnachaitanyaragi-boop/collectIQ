"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  LayoutDashboard, 
  Receipt, 
  Users, 
  CreditCard, 
  LineChart, 
  Bot, 
  ShieldAlert, 
  Sliders, 
  UserCheck, 
  ScrollText, 
  Settings, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Check, 
  Building2,
  LogOut
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeColor?: string;
}

export function Sidebar() {
  const { 
    activeNav, 
    setActiveNav, 
    sidebarCollapsed, 
    setSidebarCollapsed,
    activeWorkspace,
    setActiveWorkspace,
    kpis,
    addToast,
    currentUser,
    logout
  } = useApp();

  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);

  const workspaces = [
    { id: "ws-1", name: "Acme Enterprises", currency: "INR", symbol: "₹", timezone: "Asia/Kolkata (IST)" },
    { id: "ws-2", name: "Nova Technologies Inc", currency: "USD", symbol: "$", timezone: "America/New_York (EST)" },
    { id: "ws-3", name: "Apex Global BV", currency: "EUR", symbol: "€", timezone: "Europe/Amsterdam (CET)" },
  ];

  const primaryNavItems: NavItem[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "invoices", label: "Invoices", icon: Receipt },
    { id: "clients", label: "Clients", icon: Users },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "analytics", label: "Analytics", icon: LineChart },
  ];

  const aiIntelligenceNavItems: NavItem[] = [
    { 
      id: "ai-collections", 
      label: "AI Collections", 
      icon: Bot, 
      badge: kpis.pendingApprovals > 0 ? kpis.pendingApprovals : undefined,
      badgeColor: "bg-[#8B5CF6]/30 text-[#A78BFA] border border-[#8B5CF6]/40"
    },
    { id: "risk-intelligence", label: "Risk Intelligence", icon: ShieldAlert },
    { id: "automation-rules", label: "Automation Rules", icon: Sliders },
  ];

  const workspaceNavItems: NavItem[] = [
    { id: "team", label: "Team & Permissions", icon: UserCheck },
    { id: "activity-logs", label: "Activity Logs", icon: ScrollText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleSelectWorkspace = (ws: typeof workspaces[0]) => {
    setActiveWorkspace(ws);
    setWorkspaceMenuOpen(false);
    addToast("Workspace Switched", `Active workspace changed to ${ws.name} (${ws.currency})`);
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ease-in-out border-r border-[#1E2638] bg-[#0B0F19] flex flex-col justify-between select-none ${
        sidebarCollapsed ? "w-[76px]" : "w-[280px]"
      }`}
    >
      {/* Top Header / Brand */}
      <div className="flex flex-col">
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#1E2638]/70">
          <div 
            onClick={() => setActiveNav("overview")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#22D3EE] flex items-center justify-center shadow-glow-violet group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#22D3EE] border-2 border-[#0B0F19] animate-pulse" />
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-[#F8FAFC] flex items-center gap-1.5">
                  Collect<span className="text-[#22D3EE]">IQ</span>
                  <span className="text-xs uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#8B5CF6]/25 text-[#A78BFA] border border-[#8B5CF6]/40">
                    AI
                  </span>
                </span>
                <span className="text-xs text-[#9299AD] font-medium -mt-0.5">
                  Receivables Intelligence
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 rounded-lg text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D] border border-transparent hover:border-[#252D40] transition-colors"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Workspace Selector */}
        {!sidebarCollapsed ? (
          <div className="px-3 pt-3.5 relative">
            <button
              onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-[#111625] hover:bg-[#151C2D] border border-[#252D40] transition-all text-left group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#1E2638] flex items-center justify-center text-sm font-bold text-[#22D3EE] shrink-0 border border-[#252D40]">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <div className="text-sm font-bold text-[#F8FAFC] truncate">
                    {activeWorkspace.name}
                  </div>
                  <div className="text-xs text-[#9299AD]">
                    {activeWorkspace.currency} ({activeWorkspace.symbol}) • Indian SME
                  </div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#9299AD] shrink-0 group-hover:text-[#F8FAFC]" />
            </button>

            {/* Dropdown Menu */}
            {workspaceMenuOpen && (
              <div className="absolute top-16 left-3 right-3 z-50 p-2 bg-[#151C2D] border border-[#252D40] rounded-xl shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95">
                <div className="text-xs font-bold tracking-wider text-[#9299AD] px-2.5 py-1.5 uppercase">
                  Switch Workspace
                </div>
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => handleSelectWorkspace(ws)}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg text-left text-sm hover:bg-[#1E2638] transition-colors group"
                  >
                    <div className="truncate">
                      <div className="font-semibold text-[#F8FAFC]">{ws.name}</div>
                      <div className="text-xs text-[#9299AD]">{ws.currency} ({ws.symbol})</div>
                    </div>
                    {activeWorkspace.id === ws.id && (
                      <Check className="w-4 h-4 text-[#22D3EE]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex justify-center pt-3.5">
            <div 
              onClick={() => setSidebarCollapsed(false)}
              className="w-11 h-11 rounded-xl bg-[#111625] border border-[#252D40] flex items-center justify-center cursor-pointer text-[#22D3EE]"
              title={activeWorkspace.name}
            >
              <Building2 className="w-5 h-5" />
            </div>
          </div>
        )}

        {/* Navigation Groups */}
        <div className="flex flex-col gap-5 px-3 pt-5 overflow-y-auto max-h-[calc(100vh-220px)]">
          {/* Main Group */}
          <div>
            {!sidebarCollapsed && (
              <div className="text-xs font-bold tracking-wider text-[#64748B] uppercase px-2.5 mb-2">
                Receivables
              </div>
            )}
            <div className="flex flex-col gap-1">
              {primaryNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveNav(item.id)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                      isActive
                        ? "bg-[#1A2236] text-[#F8FAFC] shadow-sm border border-[#8B5CF6]/40 font-semibold"
                        : "text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D]/80"
                    } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 rounded-r bg-gradient-to-b from-[#8B5CF6] to-[#22D3EE]" />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? "text-[#22D3EE]" : "text-[#9299AD] group-hover:text-[#F8FAFC]"
                      }`}
                    />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Intelligence Group */}
          <div>
            {!sidebarCollapsed && (
              <div className="text-xs font-bold tracking-wider text-[#64748B] uppercase px-2.5 mb-2 flex items-center justify-between">
                <span>Autonomous AI</span>
                <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
              </div>
            )}
            <div className="flex flex-col gap-1">
              {aiIntelligenceNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveNav(item.id)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                      isActive
                        ? "bg-[#1A2236] text-[#F8FAFC] shadow-sm border border-[#8B5CF6]/40 font-semibold"
                        : "text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D]/80"
                    } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 rounded-r bg-gradient-to-b from-[#8B5CF6] to-[#22D3EE]" />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? "text-[#8B5CF6]" : "text-[#9299AD] group-hover:text-[#A78BFA]"
                      }`}
                    />
                    {!sidebarCollapsed && (
                      <div className="flex items-center justify-between flex-1 min-w-0">
                        <span>{item.label}</span>
                        {item.badge && (
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-bold leading-none ${
                              item.badgeColor || "bg-[#8B5CF6]/20 text-[#A78BFA]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workspace Governance Group */}
          <div>
            {!sidebarCollapsed && (
              <div className="text-xs font-bold tracking-wider text-[#64748B] uppercase px-2.5 mb-2">
                Governance
              </div>
            )}
            <div className="flex flex-col gap-1">
              {workspaceNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveNav(item.id)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${
                      isActive
                        ? "bg-[#1A2236] text-[#F8FAFC] shadow-sm border border-[#8B5CF6]/40 font-semibold"
                        : "text-[#9299AD] hover:text-[#F8FAFC] hover:bg-[#151C2D]/80"
                    } ${sidebarCollapsed ? "justify-center px-0" : ""}`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 rounded-r bg-gradient-to-b from-[#8B5CF6] to-[#22D3EE]" />
                    )}
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive ? "text-[#22D3EE]" : "text-[#9299AD] group-hover:text-[#F8FAFC]"
                      }`}
                    />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom User Profile */}
      <div className="p-3 border-t border-[#1E2638]/70 bg-[#0B0F19]">
        {!sidebarCollapsed ? (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#111625] border border-[#252D40]">
            <div 
              onClick={() => setActiveNav("settings")}
              className="flex items-center gap-3 min-w-0 cursor-pointer group flex-1"
            >
              <div className="relative shrink-0">
                <img
                  src={currentUser?.avatar || "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"}
                  alt={currentUser?.name || "User"}
                  className="w-9 h-9 rounded-full object-cover border border-[#8B5CF6]/40 group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#34D399] border-2 border-[#111625]" />
              </div>
              <div className="truncate">
                <div className="text-sm font-bold text-[#F8FAFC] truncate group-hover:text-[#22D3EE] transition-colors">
                  {currentUser?.name || "Finance Executive"}
                </div>
                <div className="text-xs text-[#A78BFA] font-medium">
                  {currentUser?.role || "Staff"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveNav("settings")}
                className="text-[#9299AD] hover:text-[#F8FAFC] p-1.5 rounded-lg hover:bg-[#151C2D] transition-colors"
                title="Settings & Profile"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={logout}
                className="text-[#9299AD] hover:text-[#FB7185] p-1.5 rounded-lg hover:bg-[#FB7185]/10 transition-colors"
                title="Sign Out of Session"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div 
              onClick={() => setActiveNav("settings")}
              className="relative cursor-pointer"
              title={`${currentUser?.name || "User"} (${currentUser?.role || "Finance"})`}
            >
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"}
                alt={currentUser?.name || "User"}
                className="w-9 h-9 rounded-full object-cover border border-[#8B5CF6]/40"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#34D399] border-2 border-[#111625]" />
            </div>
            <button
              onClick={logout}
              className="text-[#9299AD] hover:text-[#FB7185] p-1.5 rounded-lg hover:bg-[#FB7185]/10 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
