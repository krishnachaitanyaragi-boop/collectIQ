# CollectIQ — Database Design

## 1. Database conventions

- Database: PostgreSQL through Supabase.
- Primary keys: UUID.
- Monetary fields: NUMERIC(14,2) or a precision selected for supported currencies; never binary floating point.
- Currency: ISO 4217 code stored with financial records.
- Timestamps: `timestamptz`, stored in UTC.
- Tenant isolation: `workspace_id` plus RLS.
- Use migrations as the source of truth for schema changes.

## 2. Core entities

### profiles
- `id UUID PRIMARY KEY` — references `auth.users.id`
- `full_name TEXT`
- `avatar_url TEXT NULL`
- `created_at TIMESTAMPTZ`

### workspaces
- `id UUID PRIMARY KEY`
- `name TEXT NOT NULL`
- `default_currency CHAR(3) NOT NULL`
- `timezone TEXT NOT NULL`
- `created_by UUID`
- `created_at TIMESTAMPTZ`

### workspace_members
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `user_id UUID NOT NULL`
- `role TEXT NOT NULL`
- `status TEXT NOT NULL`
- Unique constraint on `(workspace_id, user_id)`

Allowed initial roles: `owner`, `finance_manager`, `accountant`, `viewer`.

### clients
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `company_name TEXT NOT NULL`
- `contact_name TEXT NULL`
- `email TEXT NULL`
- `phone TEXT NULL`
- `billing_address JSONB NULL`
- `payment_terms_days INTEGER`
- `notes TEXT NULL`
- `archived_at TIMESTAMPTZ NULL`
- `created_at`, `updated_at TIMESTAMPTZ`

### invoices
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `client_id UUID NOT NULL`
- `invoice_number TEXT NOT NULL`
- `issue_date DATE`
- `due_date DATE`
- `currency CHAR(3) NOT NULL`
- `subtotal NUMERIC(14,2) NOT NULL`
- `discount_amount NUMERIC(14,2) NOT NULL DEFAULT 0`
- `tax_amount NUMERIC(14,2) NOT NULL DEFAULT 0`
- `total_amount NUMERIC(14,2) NOT NULL`
- `status TEXT NOT NULL`
- `notes TEXT NULL`
- `issued_at TIMESTAMPTZ NULL`
- `created_by UUID`
- `created_at`, `updated_at TIMESTAMPTZ`
- Unique `(workspace_id, invoice_number)`

Do not treat `paid_amount` and `balance_due` as independent authoritative facts unless maintained transactionally and reconciled. Prefer deriving them from valid payment and adjustment records or maintaining cached values with strict transactional updates.

### invoice_items
- `id UUID PRIMARY KEY`
- `invoice_id UUID NOT NULL`
- `description TEXT NOT NULL`
- `quantity NUMERIC(12,3) NOT NULL`
- `unit_price NUMERIC(14,2) NOT NULL`
- `line_total NUMERIC(14,2) NOT NULL`

### payments
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `invoice_id UUID NOT NULL`
- `amount NUMERIC(14,2) NOT NULL`
- `currency CHAR(3) NOT NULL`
- `payment_date DATE NOT NULL`
- `payment_method TEXT NOT NULL`
- `transaction_reference TEXT NULL`
- `status TEXT NOT NULL`
- `idempotency_key TEXT NOT NULL`
- `recorded_by UUID`
- `created_at TIMESTAMPTZ`
- Unique `(workspace_id, idempotency_key)`

### payment_adjustments
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `payment_id UUID NOT NULL`
- `amount NUMERIC(14,2) NOT NULL`
- `reason TEXT NOT NULL`
- `created_by UUID`
- `created_at TIMESTAMPTZ`

Use adjustment/reversal records instead of silently editing or deleting posted payments.

### collection_rules
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `name TEXT NOT NULL`
- `days_offset INTEGER NOT NULL`
- `offset_basis TEXT NOT NULL` — before_due / after_due
- `reminder_level TEXT NOT NULL`
- `approval_required BOOLEAN NOT NULL DEFAULT TRUE`
- `enabled BOOLEAN NOT NULL DEFAULT TRUE`

### reminder_logs
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `invoice_id UUID NOT NULL`
- `client_id UUID NOT NULL`
- `rule_id UUID NULL`
- `reminder_level TEXT NOT NULL`
- `recipient_email TEXT NOT NULL`
- `subject TEXT NOT NULL`
- `body TEXT NOT NULL`
- `status TEXT NOT NULL`
- `idempotency_key TEXT NOT NULL UNIQUE`
- `scheduled_at TIMESTAMPTZ NULL`
- `approved_by UUID NULL`
- `approved_at TIMESTAMPTZ NULL`
- `provider_message_id TEXT NULL`
- `sent_at TIMESTAMPTZ NULL`
- `failure_reason TEXT NULL`
- `created_at TIMESTAMPTZ`

### risk_assessments
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `client_id UUID NOT NULL`
- `score NUMERIC(5,2) NULL`
- `category TEXT NOT NULL`
- `factors JSONB NOT NULL`
- `model_version TEXT NOT NULL`
- `insufficient_data BOOLEAN NOT NULL DEFAULT FALSE`
- `assessed_at TIMESTAMPTZ NOT NULL`

Keep assessment history rather than overwriting every previous score.

### disputes
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `invoice_id UUID NOT NULL`
- `reason TEXT NOT NULL`
- `status TEXT NOT NULL`
- `assigned_to UUID NULL`
- `resolution_notes TEXT NULL`
- `created_at`, `updated_at TIMESTAMPTZ`

### audit_logs
- `id UUID PRIMARY KEY`
- `workspace_id UUID NOT NULL`
- `actor_user_id UUID NULL`
- `actor_type TEXT NOT NULL` — user / system
- `action TEXT NOT NULL`
- `resource_type TEXT NOT NULL`
- `resource_id UUID NULL`
- `metadata JSONB`
- `created_at TIMESTAMPTZ NOT NULL`

### ai_conversations and ai_messages
Store conversation ownership, workspace, role and timestamps. Avoid storing unnecessary sensitive financial details in prompts or long-term chat history.

## 3. Relationships

```mermaid
erDiagram
  WORKSPACES ||--o{ WORKSPACE_MEMBERS : contains
  PROFILES ||--o{ WORKSPACE_MEMBERS : joins
  WORKSPACES ||--o{ CLIENTS : owns
  CLIENTS ||--o{ INVOICES : receives
  INVOICES ||--|{ INVOICE_ITEMS : contains
  INVOICES ||--o{ PAYMENTS : receives
  PAYMENTS ||--o{ PAYMENT_ADJUSTMENTS : adjusted_by
  INVOICES ||--o{ REMINDER_LOGS : triggers
  CLIENTS ||--o{ RISK_ASSESSMENTS : assessed
  WORKSPACES ||--o{ COLLECTION_RULES : configures
  INVOICES ||--o{ DISPUTES : may_have
  WORKSPACES ||--o{ AUDIT_LOGS : records
```

## 4. Important constraints

- Invoice total must be non-negative.
- Payment amount must be positive.
- Quantity must be positive.
- Due date must not precede issue date unless explicitly allowed by a documented exception.
- Invoice client and workspace must match.
- Payment invoice and workspace must match.
- Invoice number must be unique within a workspace.
- A posted payment cannot be duplicated using the same idempotency key.
- Currency must be valid and consistent across an invoice and its payments.
- Posted financial records must be corrected through auditable adjustment workflows.

## 5. Indexes

Consider indexes on:
- `workspace_members(user_id, workspace_id)`
- `clients(workspace_id, company_name)`
- `invoices(workspace_id, status, due_date)`
- `invoices(workspace_id, client_id)`
- `payments(workspace_id, invoice_id, payment_date)`
- `reminder_logs(workspace_id, status, scheduled_at)`
- `risk_assessments(workspace_id, client_id, assessed_at)`
- `audit_logs(workspace_id, created_at)`

Validate indexes with actual query plans rather than adding indexes indiscriminately.

## 6. Financial calculation rules

Outstanding balance:

`outstanding = issued invoice total - valid payments - approved credits/adjustments`

For an MVP without credit notes, approved credits can be excluded and the rule simplified to invoice total minus valid payments.

Overdue days:

`overdue_days = max(0, reporting_date - due_date)` for an invoice with a positive outstanding balance.

A partially paid invoice can be overdue. Model payment state and aging condition separately or calculate display status from both.

## 7. DSO definition

For a reporting period:

`DSO = (average accounts receivable during period / net credit sales during period) × number of days in period`

Document the chosen average-receivables method and treatment of taxes, credit notes and non-credit sales. Do not divide by zero; show unavailable when the denominator is zero.
