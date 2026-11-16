# Software Requirements Specification (SRS)

**Product:** CollectIQ  
**Version:** 1.0

## 1. Purpose

This SRS defines the functional and non-functional requirements for CollectIQ. It is intended for developers, testers, project evaluators and maintainers.

## 2. Product perspective

CollectIQ is a browser-based, multi-tenant web application. The Next.js application provides the user interface and server-side application logic. Supabase provides PostgreSQL, authentication and object storage. External providers supply AI inference, email delivery and background-job execution.

## 3. User classes

- Owner: full workspace administration.
- Finance Manager: financial oversight and collection configuration/approval.
- Accountant: client, invoice and payment operations.
- Viewer: read-only access to permitted reports and records.

## 4. Functional requirements

### FR-01 Authentication
The system shall allow users to register, authenticate, sign out and reset passwords. Protected routes and server operations shall require a valid authenticated session.

### FR-02 Workspace management
The system shall allow an owner to create a workspace, configure its name, timezone and default currency, invite members and assign roles. A user may belong to multiple workspaces.

### FR-03 Authorization and tenant isolation
The system shall authorize every protected operation using the active workspace and the user's membership permissions. Database RLS policies shall prevent cross-workspace access.

### FR-04 Client management
The system shall support client creation, viewing, editing, searching, filtering and archiving. Client records shall belong to a workspace.

### FR-05 Invoice management
The system shall support draft invoice creation, line items, server-side calculations, issue/void workflows, PDF generation and invoice filtering. Issued invoice financial values shall be immutable except through an auditable adjustment process.

### FR-06 Payment management
The system shall record full and partial payments, maintain payment references, recalculate balances and generate receipts. Duplicate requests shall be prevented through idempotency.

### FR-07 Invoice aging
The system shall calculate days past due using the due date and the workspace's reporting date/timezone. A partially paid invoice may also be overdue.

### FR-08 Collection rules
The system shall evaluate eligible invoices against configurable reminder schedules. Paid, voided/cancelled and disputed invoices shall be excluded from automated reminders.

### FR-09 AI reminder drafting
The system shall provide relevant invoice and client context to the AI provider and request a reminder draft. The application shall validate output and shall not rely on the model for financial facts or sending authorization.

### FR-10 Reminder approval and delivery
The system shall support approval policies, send approved reminders through the email provider and record delivery outcomes. Sending shall be idempotent and revalidate invoice status immediately before delivery.

### FR-11 Risk scoring
The system shall calculate a deterministic and explainable risk score from defined factors. The system shall indicate insufficient data when history is inadequate.

### FR-12 Dashboard
The system shall calculate receivables KPIs from persisted data and support date filtering and invoice-aging visualization.

### FR-13 Forecasting
The system shall estimate expected receipts using documented assumptions and available historical payment behaviour. Forecasts shall be labelled as estimates.

### FR-14 AI assistant
The system shall answer finance questions using authorized, structured workspace data. It shall not permit arbitrary SQL execution or bypass authorization.

### FR-15 Disputes
The system shall allow authorized users to create, assign, update and resolve invoice disputes. Active disputes shall pause automated collection reminders.

### FR-16 Audit
The system shall record important user and system actions, including financial mutations, reminder approvals and delivery events.

### FR-17 Reporting
The system shall provide filtered reports and CSV exports for invoices, payments, overdue balances, client history and collections.

## 5. Non-functional requirements

### NFR-01 Performance
Set and measure performance targets under a documented test workload. Initial target: common dashboard and list API requests should complete within 2 seconds at the 95th percentile under the agreed demonstration workload, excluding slow external provider calls.

### NFR-02 Security
- HTTPS in hosted environments.
- No secrets in client-side bundles.
- Server-side authorization for mutations.
- RLS for tenant-owned records.
- Input validation and output encoding.
- Rate limits on authentication, AI and sensitive endpoints.
- Verified webhook signatures.

### NFR-03 Reliability
- Retry transient background-job failures with bounded backoff.
- Use idempotency keys for payment and reminder operations.
- Record failures and provide operational visibility.
- Do not silently drop financial events.

### NFR-04 Data integrity
- Use PostgreSQL transactions for related financial writes.
- Use NUMERIC/DECIMAL for money.
- Enforce foreign keys and check constraints.
- Preserve audit and correction history.
- Derive balances from authoritative invoice and payment records.

### NFR-05 Maintainability
- Separate UI, application services, validation and persistence.
- Use TypeScript strict mode.
- Keep modules cohesive.
- Document environment configuration and migrations.
- Add automated tests for critical rules.

### NFR-06 Usability and accessibility
- Responsive layouts.
- Clear loading, empty, success and error states.
- Keyboard-accessible controls.
- Labels and accessible validation feedback.
- Avoid relying on colour alone to convey financial status.

### NFR-07 Scalability
The initial release shall use a modular monolith and indexed PostgreSQL queries. Background work shall be moved out of request-response paths. Service separation may be considered only when measurable scaling or operational needs justify it.

### NFR-08 Privacy
Collect only required client and financial data. Define retention, export and deletion policies. Restrict access to AI context to the minimum necessary data.

## 6. Business rules

- BR-01: Invoice total is calculated by trusted backend logic.
- BR-02: Outstanding balance equals issued invoice total less valid recorded payments and approved credits/adjustments.
- BR-03: A payment cannot exceed the remaining balance unless a separately authorized overpayment/credit workflow exists.
- BR-04: Issued invoice numbers are unique within a workspace.
- BR-05: A paid invoice cannot receive a collection reminder.
- BR-06: A disputed invoice is paused from automated collection until the dispute is resolved.
- BR-07: A reminder must have an idempotency/deduplication key.
- BR-08: Risk score is advisory and explainable, not a regulated credit decision.
- BR-09: AI output cannot change financial records or permission decisions.
- BR-10: All monetary values are stored with currency and decimal-safe precision.

## 7. Assumptions and dependencies

- Users have internet access and a modern browser.
- Supabase, Gemini, Resend and Trigger.dev accounts/credentials are configured.
- Email sending domain is verified before production email delivery.
- AI and email providers may be unavailable; the application must handle provider failures.
- The first academic demonstration may use seeded test data and sandbox/test email recipients.

## 8. Constraints

- One full-stack framework: Next.js App Router.
- One primary relational database: PostgreSQL.
- Modular monolith for initial delivery.
- No production customer data in development fixtures.
- Provider API keys must remain server-side.
