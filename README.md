# CollectIQ — AI-Powered Accounts Receivable & Collections Management Platform

CollectIQ is an AI-native B2B fintech platform engineered for finance teams, agencies, and high-growth SMEs to automate receivables workflows, preserve client relationships, and accelerate cash flow recovery.

Designed with a **Dark Aurora** aesthetic, an **Editorial Bento Grid** layout, and an **Agentic AI Workflow** signature architecture, CollectIQ delivers a production-grade experience inspired by Linear, Ramp, and Stripe.

---

## 1. Visual Identity & Design System

- **Design Style:** Dark Aurora with subtle ambient glows, fine borders, and selective glassmorphism.
- **Layout Architecture:** Editorial Bento Grid with responsive cards and modular widgets.
- **Typography:** Geist font family with high legibility and tabular figures for numerical accuracy.

### Color Tokens

| Token | Hex Value | Application |
|---|---|---|
| Main Background | `#080B14` | Primary viewport backdrop |
| Sidebar Background | `#0B0F19` | Left persistent navigation shell |
| Card Surface | `#111625` | Default container surface |
| Elevated Surface | `#151C2D` | Hover states, modals & popovers |
| Borders | `#252D40` | Subtle structural dividers |
| Primary Violet | `#8B5CF6` | AI agent identity & primary accents |
| Cyan Accent | `#22D3EE` | Key data metrics & interactive highlights |
| Primary Text | `#F8FAFC` | High-contrast headers & figures |
| Secondary Text | `#9299AD` | Descriptive metadata & labels |
| Success | `#34D399` | Paid status, positive delta, healthy risk |
| Warning | `#FBBF24` | Approaching deadlines & medium risk |
| Danger | `#FB7185` | Overdue amounts & high delinquency alerts |

---

## 2. Implemented Modules & Capabilities

### 1. Overview Dashboard
- **Header:** Personalized greeting ("Good morning, Finance Team"), date indicator, and primary "Create Invoice" action.
- **KPI Bento Cards:**
  - **Total Outstanding:** ₹24,80,000 (+4.2% vs last month, interactive sparkline)
  - **Overdue Amount:** ₹6,40,000 (+12.8% vs last month, delinquency warning)
  - **Collected This Month:** ₹18,20,000 (+18.4% vs target, positive velocity)
  - **Days Sales Outstanding (DSO):** 32 Days (-3 days vs 35d industry benchmark)
- **Cash Flow Intelligence:** Recharts AreaChart with dual gradients comparing expected cash inflows with settled bank receipts.
- **AI Collections Agent Panel:** Live status indicator, autonomous telemetry (128 analyzed, 24 drafted, 6 pending, 18 collected), and interactive 6-node agentic pipeline visualizer (`DETECT → ASSESS → DRAFT → APPROVE → SEND → LOG`).
- **Invoice Aging Analysis:** Horizontal stacked bar and breakdown across Current (₹8,40,000), 1–30d (₹5,20,000), 31–60d (₹4,10,000), 61–90d (₹3,50,000), and 90+ days (₹3,60,000).
- **Priority Collections Attention Table:** Filtered list of highest-exposure receivables with immediate action triggers ("Settle", "Review Draft").
- **Recent AI Activity Feed:** Real-time event stream logging risk updates, reminder generation, and payment verifications.

### 2. Invoices & Billing
- **Full Ledger Table:** Searchable by invoice ID, client name, or email.
- **Status Tabs:** Filter across *All*, *Overdue*, *Sent*, *Partially Paid*, *Paid*, and *Draft*.
- **Slide-Over Detail Drawer:** Inspect invoice line items, tax breakdowns, remittance instructions, and payment status.
- **Create Invoice Modal:** Form with client selector, auto-generated invoice numbering, payment terms calculation (Net 15, Net 30, Net 60), dynamic line item calculator (quantity, unit price, 18% GST), and instantaneous balance computation.
- **CSV Export:** Direct export of filtered invoices.

### 3. Client Counterparties
- **Directory & 360° Profiles:** Search counterparties, filter by risk classification (Low, Medium, High).
- **Client Profile Modal:**
  - Comprehensive financials (total invoiced, outstanding, total paid, average settlement lag).
  - **Explainable AI Risk Decomposition (FR-11):** Average payment delay (30%), overdue ratio (25%), payment consistency (20%), exposure volume (15%), and missed deadlines (10%).
  - Complete history of client invoices and payment transactions.
- **Onboard Client Modal:** Capture client entity details, billing contacts, and credit terms.

### 4. Payments & Reconciliation
- **Transaction Ledger:** Tracks payment date, channel (NEFT/RTGS, UPI, Wire Transfer, Credit Card, Cheque), external UTR reference, and amount.
- **Monthly Collection Bar Chart:** Multi-month collection vs target trends with DSO correlations.
- **Record Payment Modal:** Invoice settlement wizard with balance validation, idempotency key generation, and confetti celebration.
- **Payment Receipt Preview:** Official electronic receipt modal with print and PDF download capabilities.

### 5. AI Collections Command Center
- **Supervised Autopilot:** Human-in-the-loop governance ensures no communication is dispatched without finance review.
- **Multi-Tone Reminder Studio:** Interactive preview and editing across **Friendly**, **Professional**, and **Firm Overdue** tones.
- **Direct Actions:** Instant *Approve*, *Reject*, *Edit Content*, and *Send via Resend*.
- **Standard Escalation Timeline:** Visualizes policy stages from Pre-Due (T-3d) to Delinquency (+21d).

### 6. Risk Intelligence
- **Portfolio Risk Distribution:** Donut visualization of counterparty risk tiers.
- **AI Predicted Late Payments:** Predictive forecasting with confidence intervals and suggested mitigation strategies.
- **Scorecard Matrix:** Detailed breakdown of payment delay heuristics across counterparties.
- **Recalibrate Risk Engine:** Interactive trigger that recalculates client risk scores in real-time.

### 7. Financial Analytics
- **DSO Trend Analysis:** Historical line chart comparing workspace performance against SaaS benchmarks.
- **Collection Effectiveness Index (CEI):** Top-decile metric at 88.4%.
- **Cash Flow Liquidity Projections:** Recharts area projection model for rolling 30-day liquidity.

### 8. Automation Rules
- **Rule Pipeline:** Configurable triggers (Pre-Due, Due Date Milestone, 7-Day Overdue, Delinquency Escalation).
- **Interactive Toggles:** Enable or pause rules on demand.
- **Rule Modal:** Create or edit days offset, basis, reminder level, and approval requirements.
- **Execution History:** Worker scan audit trail.

### 9. Team & Permissions
- **RBAC Governance:** Member management across *Owner*, *Finance Manager*, *Accountant*, and *Viewer*.
- **Invite Member:** Email invitations with assigned privilege tiers.

### 10. Activity Logs & Security Audit Trail
- **SOC-2 Type II Read-Only Log:** Comprehensive tracking of actors (Human User, CollectIQ AI Agent, System Worker), event types, timestamps, and host addresses.
- **Export Audit Log:** CSV download for compliance reporting.

### 11. Workspace Settings
- Organization profile, GSTIN registration, currency selection (INR ₹, USD $, EUR €), timezone configuration, Gemini model selection (Gemini 1.5 Pro / Flash), and infrastructure service statuses.

---

## 3. Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5 (Strict Mode)
- **Styling:** Tailwind CSS 3.4 with custom Dark Aurora design tokens
- **Data Visualizations:** Recharts (AreaChart, BarChart, LineChart, PieChart)
- **Icons:** Lucide React
- **Celebration Effects:** Canvas Confetti

---

## 4. Getting Started

### Prerequisites

- Node.js 18+ (tested up to Node 26)
- pnpm (recommended) or npm

### Installation & Launch

1. Navigate to the `collectiq` folder:
   ```bash
   cd collectiq
   ```

2. Start the local development server:
   ```bash
   pnpm dev
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

### Building for Production

To create an optimized production build:
```bash
pnpm run build
pnpm start
```
