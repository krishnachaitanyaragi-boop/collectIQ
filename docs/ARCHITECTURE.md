# CollectIQ — Architecture and Design

## 1. Architecture style

Use a **modular monolith** implemented with Next.js App Router and TypeScript. The application is deployed as one product but organized into cohesive business modules.

Do not create separate microservices for the academic MVP.

## 2. Technology stack

| Concern | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| UI | React, Tailwind CSS, shadcn/ui |
| Forms | React Hook Form |
| Validation | Zod |
| Charts | Recharts |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Authorization | Application permission checks + RLS |
| AI | Google Gemini API |
| Email | Resend |
| Background jobs | Trigger.dev |
| PDF | @react-pdf/renderer |
| Tests | Vitest + Playwright |
| Hosting | Vercel |

## 3. Logical architecture

```mermaid
flowchart TB
    USER[Workspace users]
    BROWSER[Browser / React UI]
    NEXT[Next.js App Router]
    ROUTES[Route Handlers / Server Actions]
    SERVICES[Application service layer]
    REPOS[Data access layer]
    DB[(Supabase PostgreSQL)]
    AUTH[Supabase Auth]
    JOBS[Trigger.dev]
    AI[Gemini API]
    MAIL[Resend]
    STORAGE[Supabase Storage]

    USER --> BROWSER
    BROWSER --> NEXT
    NEXT --> ROUTES
    ROUTES --> SERVICES
    SERVICES --> REPOS
    REPOS --> DB
    NEXT --> AUTH
    SERVICES --> JOBS
    JOBS --> SERVICES
    SERVICES --> AI
    SERVICES --> MAIL
    SERVICES --> STORAGE
```

## 4. Application layers

### Presentation layer
- App Router pages and layouts.
- React components.
- Client-side forms and charts.
- Loading, error and empty states.

### API/application layer
- Route Handlers for REST endpoints and webhooks.
- Server Actions for appropriate first-party mutations.
- Authentication and authorization checks.
- Zod request validation.
- Response shaping and error handling.

### Domain/service layer
- Invoice service.
- Payment service.
- Client service.
- Collection policy service.
- Reminder service.
- Risk scoring service.
- Analytics service.
- Forecast service.
- Dispute service.
- Audit service.

### Persistence layer
- Supabase server client.
- PostgreSQL queries and transactions.
- RLS policies.
- Database migrations and indexes.

## 5. Suggested source layout

```text
src/
  app/
    (public)/
      page.tsx
    (auth)/
      login/
      register/
    (dashboard)/
      dashboard/
      clients/
      invoices/
      payments/
      collections/
      risk-intelligence/
      analytics/
      assistant/
      disputes/
      team/
      activity/
      settings/
    api/
      clients/
      invoices/
      payments/
      collections/
      analytics/
      risk/
      assistant/
      webhooks/
  components/
    ui/
    layout/
    dashboard/
    clients/
    invoices/
    payments/
    charts/
  modules/
    auth/
    workspaces/
    clients/
    invoices/
    payments/
    collections/
    risk/
    analytics/
    assistant/
    disputes/
    audit/
  lib/
    supabase/
    gemini/
    resend/
    permissions/
    validations/
    money/
  types/
  config/
supabase/
  migrations/
  seed.sql
  tests/
tests/
  unit/
  integration/
  e2e/
docs/
```

## 6. Security and tenant isolation

- Every tenant-owned table must include `workspace_id` directly or be reachable through a protected parent relationship.
- Every request must establish the authenticated user and active workspace.
- Verify membership and capability server-side.
- Add RLS policies for tenant-owned tables.
- Never trust a workspace ID supplied by the browser without verifying membership.
- Never expose the Supabase service-role key to the browser.
- Use least-privilege access for background jobs.
- Verify webhook signatures before processing provider events.

## 7. Background processing

Use Trigger.dev for:
- Scheduled invoice-aging scans.
- Reminder draft generation.
- Reminder delivery.
- Email retry handling.
- Risk profile refresh.
- Forecast refresh.

Jobs must be idempotent, observable and safe to retry. Recheck invoice eligibility immediately before sending.

## 8. AI integration boundary

Gemini may:
- Draft reminder language.
- Summarize client payment history.
- Explain a deterministic risk score.
- Summarize authorized receivables data.

Gemini must not:
- Calculate authoritative invoice balances.
- Decide access permissions.
- Decide whether an invoice is paid.
- Select arbitrary recipients.
- Execute arbitrary SQL.
- Send an email without the application's eligibility and approval checks.

## 9. Key architecture decisions

| Decision | Reason |
|---|---|
| Modular monolith | Appropriate complexity for a student project and initial product |
| PostgreSQL | Strong relational integrity for financial records |
| Server-side business logic | Prevent client manipulation of financial rules |
| RLS | Defence-in-depth for workspace isolation |
| Background jobs | Avoid long-running work in web requests |
| AI as an assistive layer | Keep financial truth deterministic and auditable |
| Idempotency | Prevent duplicate payments and reminders |

## 10. Reliability patterns

- Database transaction for payment creation and related balance/state changes.
- Idempotency key for externally retried operations.
- Bounded exponential backoff for transient provider failures.
- Dead-letter or failed-job visibility for repeated failures.
- Structured logs with correlation IDs.
- Provider webhook event deduplication.
- Periodic reconciliation of derived values against source records.
