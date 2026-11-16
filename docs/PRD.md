# Product Requirements Document (PRD)

**Product:** CollectIQ  
**Version:** 1.0  
**Status:** Baseline specification  
**Product type:** Multi-tenant B2B SaaS web application

## 1. Executive summary

CollectIQ is an intelligent Accounts Receivable (AR) and collections management platform for agencies and small-to-medium businesses. It centralizes client records, invoices, payments, overdue monitoring, collection communications and receivables analytics.

The product reduces manual spreadsheet tracking and repetitive follow-up work while helping finance teams prioritize collection activity and preserve client relationships.

## 2. Problem statement

Businesses often:
- Track invoices and due dates in spreadsheets.
- Manually draft and send payment reminders.
- Lose visibility into partial payments and remaining balances.
- Lack a consistent way to assess client payment behaviour.
- Prepare receivables reports manually.
- Fail to prioritize collection activity using consistent rules.

CollectIQ provides a centralized, auditable workflow for managing receivables from invoice issuance through payment collection.

## 3. Product vision

**Get paid faster. Preserve client relationships. Make collections measurable.**

CollectIQ should provide a reliable source of truth for receivables and a controlled automation layer for collection workflows.

## 4. Goals

1. Centralize clients, invoices, payments and collection activity.
2. Calculate outstanding balances accurately.
3. Identify upcoming and overdue invoices.
4. Generate contextual reminder drafts using AI.
5. Provide explainable client payment-risk indicators.
6. Give finance teams useful receivables and cash-flow visibility.
7. Protect financial data through workspace isolation and role permissions.
8. Maintain an auditable history of financial and collection actions.

## 5. Non-goals

The initial product is not intended to replace:
- Full accounting or ERP software
- Payroll systems
- Tax filing software
- Bank reconciliation platforms
- Credit bureau services
- Legal debt recovery services

## 6. Target users

| Role | Primary needs |
|---|---|
| Workspace Owner | Workspace administration, complete business visibility, team management |
| Finance Manager | Collection oversight, reminder approvals, risk and analytics |
| Accountant | Client, invoice and payment operations |
| Viewer | Read-only dashboards and reports |

## 7. Product modules

### 7.1 Authentication and workspace
- Register, sign in, sign out and reset password.
- Create and configure a workspace.
- Invite and manage workspace members.
- Support a user belonging to multiple workspaces.
- Enforce workspace-level data access.

### 7.2 Client management
- Create, view, edit, search, filter and archive clients.
- Store company and contact information, billing details, payment terms and notes.
- Show client invoices, payments, outstanding balance and payment history.
- Show risk score and explainable risk factors when sufficient data exists.

### 7.3 Invoice management
- Create draft invoices with line items.
- Calculate subtotal, tax, discounts and total on the server.
- Issue invoices with unique workspace-scoped invoice numbers.
- Set issue date, due date, currency and payment terms.
- Generate downloadable PDF invoices.
- Track draft, issued, partially paid, paid, overdue, disputed and voided states/conditions.
- Preserve issued invoice history; use credit notes or controlled adjustments rather than silently changing financial records.

### 7.4 Payment management
- Record full and partial payments.
- Store amount, date, method and external reference.
- Recalculate remaining balance.
- Generate receipts.
- Prevent duplicate submissions.
- Preserve correction/reversal history.

### 7.5 Smart collections
- Identify upcoming and overdue eligible invoices.
- Apply workspace-configured reminder schedules.
- Generate personalized reminder drafts using Gemini.
- Support friendly, polite, firm and escalation templates.
- Allow editing and approval before sending.
- Send through Resend.
- Record scheduled, approved, sent, delivered, failed and cancelled outcomes where provider events are available.
- Retry transient failures safely.
- Prevent duplicate reminders.

### 7.6 Client risk intelligence
- Calculate a transparent score from normalized payment-behaviour factors.
- Show Low, Medium or High risk categories using configurable thresholds.
- Explain the score and its contributing factors.
- Show insufficient-data status for clients without enough history.
- Recalculate after relevant financial events or scheduled refreshes.

Initial illustrative weights:
- Average payment delay: 30%
- Overdue invoice ratio: 25%
- Payment consistency: 20%
- Outstanding exposure: 15%
- Missed deadlines: 10%

These weights and thresholds must be configurable and validated. They are not a regulated credit score.

### 7.7 Receivables dashboard and analytics
- Total outstanding balance.
- Overdue balance.
- Collected amount for selected period.
- Average DSO for a defined period.
- Collection efficiency against a defined target.
- Upcoming due amounts.
- Invoice aging buckets.
- Monthly collection trend.
- Client risk distribution.
- CSV report export.
- Date filters and last-updated indicator.

### 7.8 Cash-flow forecast
- Estimate expected collection dates from due dates and client payment history.
- Produce weekly and monthly estimates.
- Compare forecast with actual receipts.
- Show assumptions and confidence/coverage limitations.
- Start with a transparent heuristic, not a claim of trained machine learning.

### 7.9 AI finance assistant
- Answer questions about authorized workspace receivables.
- Summarize overdue accounts and collection priorities.
- Reference the underlying records used.
- Respect user role permissions.
- Use allowlisted application queries and structured data retrieval.
- Never execute arbitrary LLM-generated SQL.

### 7.10 Dispute management
- Record dispute reason and supporting attachments.
- Assign a responsible team member.
- Track status and resolution notes.
- Pause automated collection reminders while a dispute is active.
- Preserve dispute history.

### 7.11 Audit logs
- Record actor, action, resource, timestamp and relevant change metadata.
- Record system-generated collection actions.
- Support filtering by user, action and date.
- Prevent ordinary users from altering audit history.

## 8. User experience and navigation

Protected application navigation:
- Overview
- Clients
- Invoices
- Payments
- Collections
- Risk Intelligence
- Analytics
- AI Assistant
- Disputes
- Team
- Activity Logs
- Settings

Public routes:
- Landing page
- Login
- Registration
- Password reset

## 9. User stories

- As an owner, I want to see total and overdue receivables so I can understand the business's collection position.
- As an owner, I want to manage workspace members and permissions.
- As a finance manager, I want to prioritize overdue invoices and approve reminders.
- As an accountant, I want to record partial payments and issue receipts.
- As a viewer, I want to inspect reports without changing financial records.
- As a finance manager, I want an explanation of each client risk score.
- As a user, I want disputed invoices excluded from automated reminders.

## 10. Success metrics

Measure these after implementation:
- Outstanding receivables
- Overdue balance and overdue ratio
- DSO for a defined reporting period
- Collection efficiency against a defined target
- Average days past due at payment
- Reminder delivery rate
- Reminder failure rate
- Duplicate reminder rate
- Payment recovery rate for targeted overdue balances
- Automation rate for eligible reminders

Do not claim business impact until supported by actual usage data.

## 11. Release plan

### MVP
Authentication, workspace isolation, clients, invoices, payments, dashboard, basic reports and role-based access.

### Release 2
Risk scoring, AI reminder drafting, reminder approval, Resend delivery, scheduled jobs and audit logs.

### Release 3
Cash-flow forecasting, AI finance assistant, disputes, advanced reporting and optional payment gateway.

## 12. Product acceptance criteria

The product is ready for an MVP demonstration when:
- A user can register and create a workspace.
- Workspace members have distinct roles.
- Clients and invoices can be created and managed.
- Partial and full payments update balances correctly.
- Dashboard metrics are derived from persisted records.
- A user cannot access another workspace's records.
- Viewers cannot perform financial mutations.
- Tests cover critical financial calculations and authorization.
- Seed data supports a repeatable demonstration.
