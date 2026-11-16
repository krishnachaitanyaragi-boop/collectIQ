"use client";

import React from "react";
import { AppProvider, useApp } from "@/context/AppContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNavbar } from "@/components/layout/TopNavbar";
import { ToastContainer } from "@/components/ui/ToastContainer";

import { OverviewPage } from "@/components/pages/OverviewPage";
import { InvoicesPage } from "@/components/pages/InvoicesPage";
import { ClientsPage } from "@/components/pages/ClientsPage";
import { PaymentsPage } from "@/components/pages/PaymentsPage";
import { AnalyticsPage } from "@/components/pages/AnalyticsPage";
import { AiCollectionsPage } from "@/components/pages/AiCollectionsPage";
import { RiskIntelligencePage } from "@/components/pages/RiskIntelligencePage";
import { AutomationRulesPage } from "@/components/pages/AutomationRulesPage";
import { TeamPage } from "@/components/pages/TeamPage";
import { ActivityLogsPage } from "@/components/pages/ActivityLogsPage";
import { SettingsPage } from "@/components/pages/SettingsPage";
import { LoginPage } from "@/components/pages/LoginPage";

import { CreateInvoiceModal } from "@/components/modals/CreateInvoiceModal";
import { RecordPaymentModal } from "@/components/modals/RecordPaymentModal";
import { PaymentReceiptModal } from "@/components/modals/PaymentReceiptModal";
import { ClientProfileModal } from "@/components/modals/ClientProfileModal";

function DashboardApp() {
  const { activeNav, sidebarCollapsed, currentUser } = useApp();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#080B14] text-[#F8FAFC]">
        <LoginPage />
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC]">
      {/* Background Aurora Ambient Lights */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-1/4 right-1/4 w-[450px] h-[300px] bg-[#22D3EE]/8 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Navigation Layout */}
      <Sidebar />
      <TopNavbar />

      {/* Main Content Area */}
      <main
        className={`pt-20 pb-12 px-6 transition-all duration-300 relative z-10 ${
          sidebarCollapsed ? "ml-[76px]" : "ml-[280px]"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {activeNav === "overview" && <OverviewPage />}
          {activeNav === "invoices" && <InvoicesPage />}
          {activeNav === "clients" && <ClientsPage />}
          {activeNav === "payments" && <PaymentsPage />}
          {activeNav === "analytics" && <AnalyticsPage />}
          {activeNav === "ai-collections" && <AiCollectionsPage />}
          {activeNav === "risk-intelligence" && <RiskIntelligencePage />}
          {activeNav === "automation-rules" && <AutomationRulesPage />}
          {activeNav === "team" && <TeamPage />}
          {activeNav === "activity-logs" && <ActivityLogsPage />}
          {activeNav === "settings" && <SettingsPage />}
        </div>
      </main>

      {/* Global Interactive Modals */}
      <CreateInvoiceModal />
      <RecordPaymentModal />
      <PaymentReceiptModal />
      <ClientProfileModal />

      {/* Toast Notification Layer */}
      <ToastContainer />
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <DashboardApp />
    </AppProvider>
  );
}
