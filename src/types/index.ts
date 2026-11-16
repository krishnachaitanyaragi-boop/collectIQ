export type RiskCategory = "Low" | "Medium" | "High";

export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue" | "Partially Paid" | "Disputed" | "Void";

export type PaymentMethod = "NEFT/RTGS" | "UPI" | "Wire Transfer" | "Credit Card" | "Cheque";

export type ReminderLevel = "friendly" | "professional" | "firm" | "escalation";

export type ReminderStatus = "draft" | "pending_approval" | "approved" | "sent" | "rejected";

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxPercent: number;
  lineTotal: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  balanceDue: number;
  paidAmount: number;
  status: InvoiceStatus;
  paymentTerms: "Net 15" | "Net 30" | "Net 60" | "Net 90" | "Due on Receipt";
  lineItems: LineItem[];
  notes?: string;
  daysOverdue: number;
  riskLevel: RiskCategory;
  aiRecommendation?: string;
  createdDate: string;
}

export interface Client {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  billingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  paymentTermsDays: number;
  totalInvoiced: number;
  outstandingBalance: number;
  paidAmount: number;
  avgPaymentDelayDays: number;
  riskCategory: RiskCategory;
  riskScore: number; // 0 to 100
  riskFactors: {
    averagePaymentDelay: number; // 30% weight
    overdueRatio: number; // 25% weight
    paymentConsistency: number; // 20% weight
    outstandingExposure: number; // 15% weight
    missedDeadlines: number; // 10% weight
    explanation: string;
  };
  totalInvoicesCount: number;
  paidInvoicesCount: number;
  lastPaymentDate?: string;
  createdDate: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  amount: number;
  currency: string;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  transactionReference: string;
  status: "Completed" | "Pending" | "Reversed";
  idempotencyKey: string;
  notes?: string;
  receiptNumber: string;
  recordedBy: string;
}

export interface AIReminder {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  recipientEmail: string;
  amount: number;
  dueDate: string;
  daysOverdue: number;
  reminderLevel: ReminderLevel;
  subject: string;
  body: string;
  status: ReminderStatus;
  generatedDate: string;
  scheduledSendDate: string;
  toneVariations: {
    friendly: { subject: string; body: string };
    professional: { subject: string; body: string };
    firm: { subject: string; body: string };
  };
  aiConfidence: number; // e.g. 96%
  suggestedAction: string;
  riskScore: number;
}

export interface CollectionRule {
  id: string;
  name: string;
  description: string;
  daysOffset: number;
  offsetBasis: "before_due" | "after_due" | "on_due";
  reminderLevel: ReminderLevel;
  approvalRequired: boolean;
  enabled: boolean;
  lastTriggered?: string;
  executionsCount: number;
  targetCount: number;
}

export interface AIActivityItem {
  id: string;
  type: "risk_detected" | "reminder_drafted" | "approval_requested" | "payment_recorded" | "risk_updated" | "rule_triggered";
  title: string;
  description: string;
  timestamp: string;
  actor: "CollectIQ Agent" | "System Worker" | "Finance Team";
  status: "success" | "warning" | "alert" | "info";
  entityId?: string;
  metadata?: Record<string, any>;
}

export interface WorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Finance Manager" | "Accountant" | "Viewer";
  avatar: string;
  status: "Active" | "Invited";
  joinedDate: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  actorType: "User" | "AI Agent" | "System";
  action: string;
  resourceType: "Invoice" | "Payment" | "Reminder" | "Client" | "Rule" | "Workspace";
  resourceId: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}
