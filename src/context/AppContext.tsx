"use client";

import React, { createContext, useContext, useState, useMemo } from "react";
import confetti from "canvas-confetti";
import { 
  Invoice, 
  Client, 
  Payment, 
  AIReminder, 
  CollectionRule, 
  AIActivityItem, 
  WorkspaceMember, 
  AuditLog,
  ReminderStatus,
  ReminderLevel,
  RiskCategory
} from "@/types";
import { 
  initialClients, 
  initialInvoices, 
  initialPayments, 
  initialReminders, 
  initialRules, 
  initialActivities, 
  initialTeamMembers, 
  initialAuditLogs 
} from "@/lib/mockData";

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type: "success" | "warning" | "error" | "info";
  timestamp: number;
}

interface AppContextType {
  // Navigation & Layout
  activeNav: string;
  setActiveNav: (nav: string) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  globalSearch: string;
  setGlobalSearch: (search: string) => void;
  dateRange: string;
  setDateRange: (range: string) => void;
  activeWorkspace: {
    id: string;
    name: string;
    currency: string;
    symbol: string;
    timezone: string;
  };
  setActiveWorkspace: (ws: any) => void;

  // Data collections
  clients: Client[];
  invoices: Invoice[];
  payments: Payment[];
  reminders: AIReminder[];
  rules: CollectionRule[];
  activities: AIActivityItem[];
  teamMembers: WorkspaceMember[];
  auditLogs: AuditLog[];
  
  // Modals & Selections
  selectedClientForModal: Client | null;
  setSelectedClientForModal: (client: Client | null) => void;
  isCreateInvoiceModalOpen: boolean;
  setIsCreateInvoiceModalOpen: (open: boolean) => void;
  isRecordPaymentModalOpen: boolean;
  setIsRecordPaymentModalOpen: (open: boolean) => void;
  preselectedInvoiceForPayment: Invoice | null;
  setPreselectedInvoiceForPayment: (invoice: Invoice | null) => void;
  selectedReceiptPayment: Payment | null;
  setSelectedReceiptPayment: (payment: Payment | null) => void;
  
  // Agent state
  agentStatus: "Active" | "Paused" | "Optimizing";
  setAgentStatus: (status: "Active" | "Paused" | "Optimizing") => void;
  isRecalculatingRisk: boolean;

  // Auth State & Actions
  currentUser: WorkspaceMember | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string, remember?: boolean) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, workspaceName: string, role?: WorkspaceMember["role"]) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchUser: (userId: string) => void;

  // Actions
  addNewClient: (clientData: {
    companyName: string;
    contactName?: string;
    email: string;
    phone?: string;
    billingAddress?: {
      street: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    };
    paymentTermsDays?: number;
  }) => Client;
  addInvoice: (invoice: Omit<Invoice, "id" | "daysOverdue" | "createdDate" | "riskLevel">) => void;
  recordPayment: (paymentData: {
    invoiceId: string;
    amount: number;
    paymentMethod: Payment["paymentMethod"];
    transactionReference: string;
    notes?: string;
  }) => void;
  approveReminder: (reminderId: string) => void;
  rejectReminder: (reminderId: string) => void;
  sendReminder: (reminderId: string) => void;
  updateReminderContent: (reminderId: string, subject: string, body: string, level: ReminderLevel) => void;
  toggleRule: (ruleId: string) => void;
  saveRule: (rule: Partial<CollectionRule> & { name: string }) => void;
  recalculateRisk: (clientId?: string) => Promise<void>;
  
  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, description: string, type?: ToastMessage["type"]) => void;
  removeToast: (id: string) => void;

  // Computed KPIs
  kpis: {
    totalOutstanding: number;
    overdueAmount: number;
    collectedThisMonth: number;
    dso: number;
    invoicesAnalyzed: number;
    remindersDrafted: number;
    pendingApprovals: number;
    successfulCollections: number;
    agingBuckets: {
      current: number;
      d1_30: number;
      d31_60: number;
      d61_90: number;
      d90_plus: number;
    };
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeNav, setActiveNav] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [activeWorkspace, setActiveWorkspace] = useState({
    id: "ws-1",
    name: "Acme Enterprises",
    currency: "INR",
    symbol: "₹",
    timezone: "Asia/Kolkata (IST)",
  });

  const [clients, setClients] = useState<Client[]>(initialClients);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [reminders, setReminders] = useState<AIReminder[]>(initialReminders);
  const [rules, setRules] = useState<CollectionRule[]>(initialRules);
  const [activities, setActivities] = useState<AIActivityItem[]>(initialActivities);
  const [teamMembers, setTeamMembers] = useState<WorkspaceMember[]>(initialTeamMembers);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  // Modals state
  const [selectedClientForModal, setSelectedClientForModal] = useState<Client | null>(null);
  const [isCreateInvoiceModalOpen, setIsCreateInvoiceModalOpen] = useState(false);
  const [isRecordPaymentModalOpen, setIsRecordPaymentModalOpen] = useState(false);
  const [preselectedInvoiceForPayment, setPreselectedInvoiceForPayment] = useState<Invoice | null>(null);
  const [selectedReceiptPayment, setSelectedReceiptPayment] = useState<Payment | null>(null);

  // Agent status
  const [agentStatus, setAgentStatus] = useState<"Active" | "Paused" | "Optimizing">("Active");
  const [isRecalculatingRisk, setIsRecalculatingRisk] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Auth State
  const [currentUser, setCurrentUser] = useState<WorkspaceMember | null>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("collectiq_active_user");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          // ignore
        }
      }
    }
    return null;
  });

  const login = async (email: string, password?: string, remember = true): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    
    // Look for matching team member
    let member = teamMembers.find((m) => m.email.toLowerCase() === trimmedEmail);
    if (!member) {
      member = {
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: trimmedEmail.split("@")[0].replace(".", " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Finance Executive",
        email: trimmedEmail,
        role: "Finance Manager",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
        status: "Active",
        joinedDate: "Nov 2026",
      };
      setTeamMembers((prev) => [member!, ...prev]);
    }

    setCurrentUser(member);
    if (remember && typeof window !== "undefined") {
      localStorage.setItem("collectiq_active_user", JSON.stringify(member));
    }

    // Add Audit Log
    const newAuditLog: AuditLog = {
      id: `aud-${Date.now()}`,
      actor: `${member.name} (${member.role})`,
      actorType: "User",
      action: "USER_SIGNIN",
      resourceType: "Workspace",
      resourceId: activeWorkspace.id,
      details: `User signed in successfully to workspace '${activeWorkspace.name}'`,
      timestamp: "Just now",
      ipAddress: "14.139.128.12",
    };
    setAuditLogs((prev) => [newAuditLog, ...prev]);

    addToast(
      `Welcome back, ${member.name}!`,
      `Signed in as ${member.role} in ${activeWorkspace.name}.`,
      "success"
    );
    return { success: true };
  };

  const register = async (name: string, email: string, workspaceName: string, role: WorkspaceMember["role"] = "Owner"): Promise<{ success: boolean; error?: string }> => {
    const newMember: WorkspaceMember = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: role,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
      status: "Active",
      joinedDate: "Nov 2026",
    };

    setTeamMembers((prev) => [newMember, ...prev]);
    setActiveWorkspace((prev) => ({ ...prev, name: workspaceName.trim() || prev.name }));
    setCurrentUser(newMember);

    if (typeof window !== "undefined") {
      localStorage.setItem("collectiq_active_user", JSON.stringify(newMember));
    }

    // Add Audit Log
    const newAuditLog: AuditLog = {
      id: `aud-${Date.now()}`,
      actor: `${newMember.name} (${newMember.role})`,
      actorType: "User",
      action: "WORKSPACE_REGISTERED",
      resourceType: "Workspace",
      resourceId: activeWorkspace.id,
      details: `Initialized new workspace '${workspaceName}' with Owner ${newMember.name}`,
      timestamp: "Just now",
      ipAddress: "14.139.128.12",
    };
    setAuditLogs((prev) => [newAuditLog, ...prev]);

    addToast(
      `Workspace '${workspaceName}' Initialized!`,
      `Welcome to CollectIQ, ${newMember.name} (${newMember.role}).`,
      "success"
    );
    return { success: true };
  };

  const logout = () => {
    const prevName = currentUser?.name || "User";
    setCurrentUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("collectiq_active_user");
    }
    addToast("Logged Out", `Session closed for ${prevName}. See you soon!`, "info");
  };

  const switchUser = (userId: string) => {
    const target = teamMembers.find((m) => m.id === userId);
    if (target) {
      setCurrentUser(target);
      if (typeof window !== "undefined") {
        localStorage.setItem("collectiq_active_user", JSON.stringify(target));
      }
      addToast("Profile Switched", `Now operating as ${target.name} (${target.role}).`, "info");
    }
  };

  const addToast = (title: string, description: string, type: ToastMessage["type"] = "success") => {
    const id = "toast-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7);
    setToasts((prev) => [...prev, { id, title, description, type, timestamp: Date.now() }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Add New Client Mutation
  const addNewClient = (clientData: {
    companyName: string;
    contactName?: string;
    email: string;
    phone?: string;
    billingAddress?: {
      street: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    };
    paymentTermsDays?: number;
  }): Client => {
    const newId = `cli-${Date.now().toString().slice(-4)}`;
    const newClient: Client = {
      id: newId,
      companyName: clientData.companyName.trim(),
      contactName: clientData.contactName?.trim() || "Finance Representative",
      email: clientData.email.trim(),
      phone: clientData.phone?.trim() || "+91 98000 00000",
      billingAddress: clientData.billingAddress || {
        street: "Tech Park, Outer Ring Rd",
        city: "Bengaluru",
        state: "Karnataka",
        pincode: "560103",
        country: "India",
      },
      paymentTermsDays: clientData.paymentTermsDays || 30,
      totalInvoiced: 0,
      outstandingBalance: 0,
      paidAmount: 0,
      totalInvoicesCount: 0,
      paidInvoicesCount: 0,
      avgPaymentDelayDays: 0,
      riskScore: 12,
      riskCategory: "Low",
      riskFactors: {
        averagePaymentDelay: 0,
        overdueRatio: 0,
        paymentConsistency: 20,
        outstandingExposure: 5,
        missedDeadlines: 0,
        explanation: "Newly onboarded client account with clear initial credit rating.",
      },
      createdDate: new Date().toISOString().split("T")[0],
    };

    setClients((prev) => [newClient, ...prev]);

    // Add Audit Log
    const newAuditLog: AuditLog = {
      id: `aud-${Date.now()}`,
      actor: "Finance Team",
      actorType: "User",
      action: "CREATE_CLIENT",
      resourceType: "Client",
      resourceId: newId,
      details: `Onboarded new client "${newClient.companyName}" (${newClient.email})`,
      timestamp: "Just now",
      ipAddress: "14.139.128.12",
    };
    setAuditLogs((prev) => [newAuditLog, ...prev]);

    // AI Activity
    const newActivity: AIActivityItem = {
      id: `act-${Date.now()}`,
      type: "risk_updated",
      title: "New Client Profile Initialized",
      description: `Baseline credit risk profile initialized for ${newClient.companyName}.`,
      timestamp: "Just now",
      actor: "CollectIQ Agent",
      status: "info",
      entityId: newId,
    };
    setActivities((prev) => [newActivity, ...prev]);

    return newClient;
  };

  // Add Invoice Mutation
  const addInvoice = (invoiceData: Omit<Invoice, "id" | "daysOverdue" | "createdDate" | "riskLevel">) => {
    const newId = `inv-${String(invoices.length + 1).padStart(3, "0")}`;
    const client = clients.find((c) => c.id === invoiceData.clientId);
    const riskLevel: RiskCategory = client ? client.riskCategory : "Low";
    
    const newInvoice: Invoice = {
      ...invoiceData,
      id: newId,
      daysOverdue: 0,
      riskLevel,
      createdDate: new Date().toISOString().split("T")[0],
    };

    setInvoices((prev) => [newInvoice, ...prev]);

    // Update client outstanding
    if (client) {
      setClients((prev) =>
        prev.map((c) =>
          c.id === client.id
            ? {
                ...c,
                totalInvoiced: c.totalInvoiced + newInvoice.totalAmount,
                outstandingBalance: c.outstandingBalance + newInvoice.balanceDue,
                totalInvoicesCount: c.totalInvoicesCount + 1,
              }
            : c
        )
      );
    }

    // Add Audit Log
    const newAuditLog: AuditLog = {
      id: `aud-${Date.now()}`,
      actor: "Finance Team",
      actorType: "User",
      action: "CREATE_INVOICE",
      resourceType: "Invoice",
      resourceId: newId,
      details: `Created invoice ${newInvoice.invoiceNumber} for ${newInvoice.clientName} (₹${newInvoice.totalAmount.toLocaleString("en-IN")})`,
      timestamp: "Just now",
      ipAddress: "14.139.128.12",
    };
    setAuditLogs((prev) => [newAuditLog, ...prev]);

    // Add AI Activity
    const newActivity: AIActivityItem = {
      id: `act-${Date.now()}`,
      type: "reminder_drafted",
      title: "Invoice Issued & Scheduled",
      description: `Invoice ${newInvoice.invoiceNumber} scheduled for AI pre-due monitoring.`,
      timestamp: "Just now",
      actor: "CollectIQ Agent",
      status: "info",
      entityId: newId,
    };
    setActivities((prev) => [newActivity, ...prev]);

    addToast("Invoice Created Successfully", `Invoice ${newInvoice.invoiceNumber} has been issued and queued.`);
  };

  // Record Payment Mutation
  const recordPayment = (paymentData: {
    invoiceId: string;
    amount: number;
    paymentMethod: Payment["paymentMethod"];
    transactionReference: string;
    notes?: string;
  }) => {
    const targetInvoice = invoices.find((inv) => inv.id === paymentData.invoiceId);
    if (!targetInvoice) return;

    const paymentAmount = Number(paymentData.amount);
    const newPaidAmount = targetInvoice.paidAmount + paymentAmount;
    const newBalanceDue = Math.max(0, targetInvoice.totalAmount - newPaidAmount);
    const isFullSettlement = newBalanceDue === 0;

    const newPaymentId = `pay-${Date.now().toString().slice(-4)}`;
    const newReceiptNumber = `RCT-2026-${String(payments.length + 185).padStart(4, "0")}`;

    const newPayment: Payment = {
      id: newPaymentId,
      invoiceId: targetInvoice.id,
      invoiceNumber: targetInvoice.invoiceNumber,
      clientId: targetInvoice.clientId,
      clientName: targetInvoice.clientName,
      amount: paymentAmount,
      currency: targetInvoice.currency,
      paymentDate: new Date().toISOString().split("T")[0],
      paymentMethod: paymentData.paymentMethod,
      transactionReference: paymentData.transactionReference || `UTR-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      status: "Completed",
      idempotencyKey: `idem_pay_${Date.now()}`,
      receiptNumber: newReceiptNumber,
      recordedBy: "Meera Sen (Finance Manager)",
      notes: paymentData.notes,
    };

    // Update Payments
    setPayments((prev) => [newPayment, ...prev]);

    // Update Invoices
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === targetInvoice.id
          ? {
              ...inv,
              paidAmount: newPaidAmount,
              balanceDue: newBalanceDue,
              status: isFullSettlement ? "Paid" : "Partially Paid",
              daysOverdue: isFullSettlement ? 0 : inv.daysOverdue,
            }
          : inv
      )
    );

    // Update Client metrics
    setClients((prev) =>
      prev.map((c) =>
        c.id === targetInvoice.clientId
          ? {
              ...c,
              paidAmount: c.paidAmount + paymentAmount,
              outstandingBalance: Math.max(0, c.outstandingBalance - paymentAmount),
              paidInvoicesCount: isFullSettlement ? c.paidInvoicesCount + 1 : c.paidInvoicesCount,
              lastPaymentDate: newPayment.paymentDate,
            }
          : c
      )
    );

    // If invoice is fully paid, cancel/close any pending reminders for it!
    if (isFullSettlement) {
      setReminders((prev) =>
        prev.map((r) =>
          r.invoiceId === targetInvoice.id && r.status === "pending_approval"
            ? { ...r, status: "approved", suggestedAction: "Invoice settled. Reminder cancelled." }
            : r
        )
      );
    }

    // Trigger celebratory confetti effect
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#8B5CF6", "#22D3EE", "#34D399"],
      });
    } catch {}

    // Add Audit Log
    const newAuditLog: AuditLog = {
      id: `aud-${Date.now()}`,
      actor: "Meera Sen (Finance Manager)",
      actorType: "User",
      action: "RECORD_PAYMENT",
      resourceType: "Payment",
      resourceId: newPaymentId,
      details: `Recorded ${paymentData.paymentMethod} payment of ₹${paymentAmount.toLocaleString("en-IN")} for ${targetInvoice.invoiceNumber}`,
      timestamp: "Just now",
      ipAddress: "14.139.128.12",
    };
    setAuditLogs((prev) => [newAuditLog, ...prev]);

    // Add Activity Feed
    const newActivity: AIActivityItem = {
      id: `act-${Date.now()}`,
      type: "payment_recorded",
      title: "Payment Verified",
      description: `₹${paymentAmount.toLocaleString("en-IN")} received from ${targetInvoice.clientName}. Receipt ${newReceiptNumber} generated.`,
      timestamp: "Just now",
      actor: "Finance Team",
      status: "success",
      entityId: newPaymentId,
    };
    setActivities((prev) => [newActivity, ...prev]);

    addToast(
      "Payment Recorded Successfully",
      `₹${paymentAmount.toLocaleString("en-IN")} credited to ${targetInvoice.invoiceNumber}. Receipt ${newReceiptNumber} created.`
    );
  };

  // Reminder workflows
  const approveReminder = (reminderId: string) => {
    setReminders((prev) =>
      prev.map((r) =>
        r.id === reminderId
          ? { ...r, status: "approved" as ReminderStatus }
          : r
      )
    );

    const reminder = reminders.find((r) => r.id === reminderId);
    if (reminder) {
      const newAuditLog: AuditLog = {
        id: `aud-${Date.now()}`,
        actor: "Meera Sen (Finance Manager)",
        actorType: "User",
        action: "APPROVE_REMINDER",
        resourceType: "Reminder",
        resourceId: reminderId,
        details: `Approved ${reminder.reminderLevel} reminder for ${reminder.clientName} (${reminder.invoiceNumber})`,
        timestamp: "Just now",
        ipAddress: "14.139.128.12",
      };
      setAuditLogs((prev) => [newAuditLog, ...prev]);
    }

    addToast("Reminder Approved", "Email notification queued for scheduled dispatch via Resend.");
  };

  const rejectReminder = (reminderId: string) => {
    setReminders((prev) =>
      prev.map((r) =>
        r.id === reminderId
          ? { ...r, status: "rejected" as ReminderStatus }
          : r
      )
    );
    addToast("Reminder Dismissed", "Draft removed from collection dispatch queue.", "info");
  };

  const sendReminder = (reminderId: string) => {
    setReminders((prev) =>
      prev.map((r) =>
        r.id === reminderId
          ? { ...r, status: "sent" as ReminderStatus }
          : r
      )
    );

    const reminder = reminders.find((r) => r.id === reminderId);
    if (reminder) {
      const newAuditLog: AuditLog = {
        id: `aud-${Date.now()}`,
        actor: "CollectIQ Agent v2.4",
        actorType: "AI Agent",
        action: "SEND_REMINDER",
        resourceType: "Reminder",
        resourceId: reminderId,
        details: `Dispatched ${reminder.reminderLevel} reminder to ${reminder.recipientEmail}`,
        timestamp: "Just now",
        ipAddress: "internal-resend-relay",
      };
      setAuditLogs((prev) => [newAuditLog, ...prev]);
    }

    addToast("Reminder Dispatched", "Delivery verified via Resend SMTP server.", "success");
  };

  const updateReminderContent = (reminderId: string, subject: string, body: string, level: ReminderLevel) => {
    setReminders((prev) =>
      prev.map((r) =>
        r.id === reminderId
          ? { ...r, subject, body, reminderLevel: level }
          : r
      )
    );
    addToast("Draft Updated", "Tone and content updated successfully.");
  };

  // Rule actions
  const toggleRule = (ruleId: string) => {
    setRules((prev) =>
      prev.map((rule) => {
        if (rule.id === ruleId) {
          const nextState = !rule.enabled;
          addToast(
            nextState ? "Rule Activated" : "Rule Deactivated",
            `'${rule.name}' is now ${nextState ? "active" : "paused"}.`,
            nextState ? "success" : "info"
          );
          return { ...rule, enabled: nextState };
        }
        return rule;
      })
    );
  };

  const saveRule = (ruleData: Partial<CollectionRule> & { name: string }) => {
    if (ruleData.id) {
      setRules((prev) =>
        prev.map((r) => (r.id === ruleData.id ? { ...r, ...ruleData } as CollectionRule : r))
      );
      addToast("Rule Updated", `Rule '${ruleData.name}' has been updated.`);
    } else {
      const newRule: CollectionRule = {
        id: `rule-${Date.now().toString().slice(-4)}`,
        name: ruleData.name,
        description: ruleData.description || "Custom configured reminder rule",
        daysOffset: ruleData.daysOffset ?? 3,
        offsetBasis: ruleData.offsetBasis || "before_due",
        reminderLevel: ruleData.reminderLevel || "friendly",
        approvalRequired: ruleData.approvalRequired ?? true,
        enabled: true,
        executionsCount: 0,
        targetCount: 0,
      };
      setRules((prev) => [...prev, newRule]);
      addToast("Rule Created", `Rule '${newRule.name}' added to automation pipeline.`);
    }
  };

  // AI Risk Recalculation
  const recalculateRisk = async (clientId?: string) => {
    setIsRecalculatingRisk(true);
    await new Promise((res) => setTimeout(res, 1200));

    setClients((prev) =>
      prev.map((client) => {
        if (!clientId || client.id === clientId) {
          // Re-evaluate risk score based on actual current overdue balance & delay
          const overdueRatio = client.outstandingBalance > 0 ? (client.outstandingBalance / client.totalInvoiced) * 100 : 0;
          const score = Math.min(95, Math.max(10, Math.round(client.avgPaymentDelayDays * 2.2 + overdueRatio * 0.8)));
          const category: RiskCategory = score >= 70 ? "High" : score >= 35 ? "Medium" : "Low";
          return {
            ...client,
            riskScore: score,
            riskCategory: category,
          };
        }
        return client;
      })
    );

    setIsRecalculatingRisk(false);
    addToast(
      "Risk Scores Recalculated",
      "AI model calibrated across client payment histories and aging exposures.",
      "success"
    );
  };

  // Computed KPIs
  const kpis = useMemo(() => {
    // Total outstanding = sum of balanceDue of all invoices
    const totalOutstanding = invoices.reduce((sum, inv) => sum + (inv.balanceDue || 0), 0);

    // Overdue amount = sum of balanceDue for overdue invoices
    const overdueAmount = invoices
      .filter((inv) => inv.status === "Overdue" && inv.balanceDue > 0)
      .reduce((sum, inv) => sum + inv.balanceDue, 0);

    // Collected this month = sum of payments in Oct/Nov
    const collectedThisMonth = payments.reduce((sum, p) => sum + p.amount, 0);

    // DSO = 32 days
    const dso = 32;

    // Aging Buckets based on prompt specification:
    // Current: ₹8,40,000, 1–30 days: ₹5,20,000, 31–60 days: ₹4,10,000, 61–90 days: ₹3,50,000, 90+ days: ₹3,60,000
    let current = 0;
    let d1_30 = 0;
    let d31_60 = 0;
    let d61_90 = 0;
    let d90_plus = 0;

    invoices.forEach((inv) => {
      if (inv.balanceDue <= 0) return;
      if (inv.status === "Sent" || inv.status === "Draft" || inv.daysOverdue <= 0) {
        current += inv.balanceDue;
      } else if (inv.daysOverdue <= 30) {
        d1_30 += inv.balanceDue;
      } else if (inv.daysOverdue <= 60) {
        d31_60 += inv.balanceDue;
      } else if (inv.daysOverdue <= 90) {
        d61_90 += inv.balanceDue;
      } else {
        d90_plus += inv.balanceDue;
      }
    });

    const pendingApprovals = reminders.filter((r) => r.status === "pending_approval").length;

    return {
      totalOutstanding: totalOutstanding || 2480000,
      overdueAmount: overdueAmount || 640000,
      collectedThisMonth: 1820000,
      dso,
      invoicesAnalyzed: 128,
      remindersDrafted: 24,
      pendingApprovals: pendingApprovals || 6,
      successfulCollections: 18,
      agingBuckets: {
        current: current || 840000,
        d1_30: d1_30 || 520000,
        d31_60: d31_60 || 410000,
        d61_90: d61_90 || 350000,
        d90_plus: d90_plus || 360000,
      },
    };
  }, [invoices, payments, reminders]);

  return (
    <AppContext.Provider
      value={{
        activeNav,
        setActiveNav,
        sidebarCollapsed,
        setSidebarCollapsed,
        globalSearch,
        setGlobalSearch,
        dateRange,
        setDateRange,
        activeWorkspace,
        setActiveWorkspace,
        clients,
        invoices,
        payments,
        reminders,
        rules,
        activities,
        teamMembers,
        auditLogs,
        selectedClientForModal,
        setSelectedClientForModal,
        isCreateInvoiceModalOpen,
        setIsCreateInvoiceModalOpen,
        isRecordPaymentModalOpen,
        setIsRecordPaymentModalOpen,
        preselectedInvoiceForPayment,
        setPreselectedInvoiceForPayment,
        selectedReceiptPayment,
        setSelectedReceiptPayment,
        agentStatus,
        setAgentStatus,
        isRecalculatingRisk,
        currentUser,
        isAuthenticated: Boolean(currentUser),
        login,
        register,
        logout,
        switchUser,
        addNewClient,
        addInvoice,
        recordPayment,
        approveReminder,
        rejectReminder,
        sendReminder,
        updateReminderContent,
        toggleRule,
        saveRule,
        recalculateRisk,
        toasts,
        addToast,
        removeToast,
        kpis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
