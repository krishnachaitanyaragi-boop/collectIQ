# CollectIQ — API Specification

## 1. Conventions

- Base path: `/api`
- Format: JSON
- Authentication: Supabase authenticated session.
- Authorization: active workspace membership and capability checks.
- Validation: Zod.
- Errors: consistent JSON error envelope.
- Pagination: cursor or page-based pagination; use one consistent approach across endpoints.
- Monetary amounts: decimal strings in API payloads to avoid floating-point ambiguity.
- All mutation endpoints should be safe against accidental duplicate submission where applicable.

Example error:

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "You do not have permission to perform this action."
  }
}
```

## 2. Authentication and workspace

Authentication endpoints may be handled by Supabase Auth SDK flows. Application endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/workspaces` | List workspaces available to user |
| POST | `/api/workspaces` | Create workspace |
| GET | `/api/workspaces/:workspaceId/members` | List members |
| POST | `/api/workspaces/:workspaceId/invitations` | Invite member |
| PATCH | `/api/workspaces/:workspaceId/members/:memberId` | Change role/status |

## 3. Clients

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/clients` | List/search/filter clients |
| POST | `/api/clients` | Create client |
| GET | `/api/clients/:clientId` | Client details |
| PATCH | `/api/clients/:clientId` | Update client |
| POST | `/api/clients/:clientId/archive` | Archive client |
| GET | `/api/clients/:clientId/summary` | Client receivables summary |
| GET | `/api/clients/:clientId/risk` | Latest risk assessment |

## 4. Invoices

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/invoices` | List/filter invoices |
| POST | `/api/invoices` | Create draft invoice |
| GET | `/api/invoices/:invoiceId` | Invoice details |
| PATCH | `/api/invoices/:invoiceId` | Update eligible draft |
| POST | `/api/invoices/:invoiceId/issue` | Issue invoice |
| POST | `/api/invoices/:invoiceId/void` | Void invoice with reason |
| GET | `/api/invoices/:invoiceId/pdf` | Generate/download PDF |
| GET | `/api/invoices/:invoiceId/payments` | List payments |

## 5. Payments

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/payments` | List payments |
| POST | `/api/invoices/:invoiceId/payments` | Record payment |
| GET | `/api/payments/:paymentId` | Payment details |
| POST | `/api/payments/:paymentId/reversals` | Create controlled reversal/adjustment |
| GET | `/api/payments/:paymentId/receipt` | Generate receipt |

Payment creation should require an idempotency key. Validate invoice ownership, workspace, currency and remaining balance inside a database transaction.

## 6. Collections and reminders

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/collections/queue` | Eligible collection queue |
| POST | `/api/collections/preview` | Preview collection actions |
| POST | `/api/collections/run` | Trigger a collection scan |
| GET | `/api/reminders` | List reminder records |
| POST | `/api/reminders/:reminderId/approve` | Approve reminder |
| POST | `/api/reminders/:reminderId/reject` | Reject reminder |
| POST | `/api/reminders/:reminderId/send` | Send approved reminder |
| POST | `/api/webhooks/resend` | Receive verified email events |

A production implementation should normally let the background worker execute scheduled sends. The send endpoint must still recheck eligibility and authorization.

## 7. Analytics and risk

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/analytics/overview` | Dashboard KPIs |
| GET | `/api/analytics/aging` | Invoice aging |
| GET | `/api/analytics/collections` | Collection trends |
| GET | `/api/analytics/cash-flow` | Cash-flow estimate |
| GET | `/api/risk/clients` | Risk distribution/list |
| POST | `/api/risk/clients/:clientId/recalculate` | Recalculate assessment |

## 8. Assistant and disputes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/assistant/conversations` | Create conversation |
| POST | `/api/assistant/conversations/:id/messages` | Ask finance question |
| GET | `/api/disputes` | List disputes |
| POST | `/api/disputes` | Create dispute |
| PATCH | `/api/disputes/:disputeId` | Update/resolve dispute |

## 9. Audit logs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/audit-logs` | Filter and view permitted audit events |

## 10. Common status codes

- `200` — successful read/update
- `201` — resource created
- `202` — background operation accepted
- `400` — invalid request
- `401` — unauthenticated
- `403` — authenticated but unauthorized
- `404` — resource not found or not visible to caller
- `409` — state conflict or duplicate operation
- `422` — validation/business rule failure
- `429` — rate limit exceeded
- `500` — unexpected server error

## 11. API security checklist

- Validate every request body and query parameter.
- Derive user identity from the authenticated session, not request input.
- Verify workspace membership and role for every operation.
- Do not trust client-provided totals, balances or risk scores.
- Use idempotency for payment and reminder sends.
- Verify webhook signatures and deduplicate provider events.
- Rate-limit expensive AI endpoints.
- Avoid returning internal provider secrets or stack traces.
