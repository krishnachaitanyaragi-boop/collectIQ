# CollectIQ — Workflows and System Diagrams

The diagrams use Mermaid syntax and can be rendered in VS Code with a Mermaid extension, GitHub Markdown or compatible documentation tools.

## 1. Context diagram

```mermaid
flowchart LR
  OWNER[Workspace Owner]
  MANAGER[Finance Manager]
  ACCOUNTANT[Accountant]
  VIEWER[Viewer]
  COLLECTIQ((CollectIQ))
  EMAIL[Email Provider]
  AI[Gemini AI]
  DB[(PostgreSQL)]

  OWNER --> COLLECTIQ
  MANAGER --> COLLECTIQ
  ACCOUNTANT --> COLLECTIQ
  VIEWER --> COLLECTIQ
  COLLECTIQ <--> DB
  COLLECTIQ <--> AI
  COLLECTIQ --> EMAIL
```

## 2. Invoice-to-payment activity

```mermaid
flowchart TD
  A[Create draft invoice] --> B[Validate client and line items]
  B --> C[Calculate totals on server]
  C --> D[Save draft]
  D --> E{Issue invoice?}
  E -->|No| F[Keep as draft]
  E -->|Yes| G[Assign unique invoice number]
  G --> H[Issue and persist invoice]
  H --> I[Send invoice email]
  I --> J[Wait for payment]
  J --> K[Record payment transaction]
  K --> L[Recalculate outstanding balance]
  L --> M{Balance is zero?}
  M -->|Yes| N[Mark paid]
  M -->|No| O[Remain partially paid]
  N --> P[Generate receipt]
  O --> Q[Continue aging and collection monitoring]
```

## 3. Payment sequence

```mermaid
sequenceDiagram
  actor Accountant
  participant UI as Next.js UI
  participant API as Payment API
  participant Auth as Auth/RBAC
  participant DB as PostgreSQL
  participant Audit as Audit Service

  Accountant->>UI: Submit payment
  UI->>API: POST payment + idempotency key
  API->>Auth: Verify session, workspace and capability
  Auth-->>API: Authorized
  API->>DB: Begin transaction
  API->>DB: Lock/check invoice and remaining balance
  API->>DB: Check idempotency key
  API->>DB: Insert payment
  API->>DB: Commit transaction
  API->>Audit: Record payment event
  API-->>UI: Payment result and new balance
```

## 4. Automated collections workflow

```mermaid
flowchart TD
  A[Scheduled Trigger.dev job] --> B[Find invoices approaching due date or overdue]
  B --> C[Load invoice, client and workspace rules]
  C --> D{Eligible?}
  D -->|No| E[Record skip reason]
  D -->|Yes| F[Check paid balance and dispute state]
  F --> G[Calculate reminder level]
  G --> H[Build trusted context]
  H --> I[Gemini drafts reminder]
  I --> J[Validate draft and recipient]
  J --> K{Approval required?}
  K -->|Yes| L[Queue for finance approval]
  K -->|No| M[Recheck eligibility and deduplication]
  L --> N{Approved?}
  N -->|No| O[Cancel/reject]
  N -->|Yes| M
  M --> P[Send through Resend]
  P --> Q[Record provider result]
  Q --> R[Retry transient failures safely]
```

## 5. Risk assessment workflow

```mermaid
flowchart TD
  A[New payment or invoice event] --> B[Load client financial history]
  B --> C{Enough history?}
  C -->|No| D[Mark insufficient data]
  C -->|Yes| E[Normalize risk factors]
  E --> F[Apply documented weights]
  F --> G[Calculate score]
  G --> H[Assign configurable category]
  H --> I[Persist assessment and factors]
  I --> J[Show explanation and suggested action]
```

## 6. Use case overview

```mermaid
flowchart LR
  Owner[Owner]
  Manager[Finance Manager]
  Accountant[Accountant]
  Viewer[Viewer]

  subgraph System[CollectIQ]
    W[Manage workspace]
    T[Manage team]
    C[Manage clients]
    I[Manage invoices]
    P[Record payments]
    R[Approve reminders]
    A[View analytics]
    K[View risk profiles]
    V[View reports]
  end

  Owner --> W
  Owner --> T
  Owner --> C
  Owner --> I
  Owner --> P
  Owner --> R
  Owner --> A
  Manager --> C
  Manager --> I
  Manager --> P
  Manager --> R
  Manager --> A
  Manager --> K
  Accountant --> C
  Accountant --> I
  Accountant --> P
  Accountant --> A
  Viewer --> A
  Viewer --> V
```

## 7. Invoice state and aging model

Payment state and overdue aging should not be represented as one mutually exclusive field. For example, a partially paid invoice can also be overdue.

Suggested dimensions:
- Lifecycle: `draft`, `issued`, `voided`
- Payment state: `unpaid`, `partially_paid`, `paid`
- Dispute state: `none`, `open`, `resolved`
- Aging: calculated from due date and outstanding balance

Display labels can combine these dimensions, such as `Partially paid · Overdue`.
