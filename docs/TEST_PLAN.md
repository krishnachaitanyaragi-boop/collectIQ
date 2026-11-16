# CollectIQ — Test Plan

## 1. Objectives

Verify that core workflows are correct, financial records remain consistent, workspace data is isolated and AI/email automation cannot bypass business rules.

## 2. Test levels and tools

| Level | Tool | Purpose |
|---|---|---|
| Unit | Vitest | Pure calculations and business rules |
| Integration | Vitest + test database | Services, queries and transactions |
| End-to-end | Playwright | Real user journeys |
| Security | Automated/manual checks | RLS, authorization and tenant isolation |
| Provider integration | Test/sandbox accounts | AI and email provider behaviour |

## 3. Critical test cases

| ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Register valid user | Account is created |
| TC-02 | Invalid login | Access is rejected |
| TC-03 | Create workspace | Workspace and owner membership created |
| TC-04 | Create client | Client belongs to active workspace |
| TC-05 | Duplicate client | Duplicate is detected or warning shown |
| TC-06 | Create invoice | Server calculates correct totals |
| TC-07 | Issue invoice | Unique invoice number assigned |
| TC-08 | Record partial payment | Outstanding balance decreases correctly |
| TC-09 | Record full payment | Balance becomes zero and payment state becomes paid |
| TC-10 | Submit same payment idempotency key twice | Only one payment is recorded |
| TC-11 | Payment exceeds balance | Rejected unless authorized overpayment flow exists |
| TC-12 | Paid invoice enters collection scan | No reminder is generated |
| TC-13 | Disputed invoice enters collection scan | Reminder is paused |
| TC-14 | Eligible overdue invoice | Reminder draft is generated |
| TC-15 | Reminder approval required | Email is not sent before approval |
| TC-16 | Invoice paid after reminder queued | Send-time recheck blocks reminder |
| TC-17 | Resend temporary failure | Failure logged and bounded retry scheduled |
| TC-18 | Viewer attempts payment mutation | Request denied |
| TC-19 | User accesses another workspace record | Access denied by API and RLS |
| TC-20 | Insufficient client history | Risk result shows insufficient data |
| TC-21 | Zero credit sales in DSO period | DSO shown as unavailable, not infinity |
| TC-22 | Audit event | Actor, action, resource and time recorded |
| TC-23 | Invalid AI response | Output rejected or safe fallback used |
| TC-24 | Invalid webhook signature | Event rejected |

## 4. Unit test targets

- Invoice subtotal/tax/discount calculations.
- Decimal-safe money calculations.
- Outstanding balance calculation.
- Overdue days.
- Invoice eligibility for reminders.
- Reminder-level selection.
- Risk-factor normalization and weighted score.
- DSO edge cases.
- Collection efficiency edge cases.
- Permission/capability mapping.

## 5. End-to-end scenarios

### Scenario A: Complete invoice lifecycle
1. Log in as accountant.
2. Create a client.
3. Create and issue an invoice.
4. Record a partial payment.
5. Verify remaining balance.
6. Record final payment.
7. Verify paid state and receipt.

### Scenario B: Collection approval
1. Seed an overdue unpaid invoice.
2. Run collection scan.
3. Verify reminder draft.
4. Log in as finance manager.
5. Approve reminder.
6. Send to a test recipient.
7. Verify provider event and audit record.

### Scenario C: Tenant isolation
1. Create two workspaces.
2. Create separate clients and invoices.
3. Authenticate as a member of workspace A.
4. Attempt to request workspace B records.
5. Verify access is denied.

## 6. Test data

Use synthetic clients and invoices only. Include:
- Paid invoice
- Unpaid current invoice
- Overdue invoice
- Partially paid overdue invoice
- Disputed invoice
- Voided invoice
- Client with sufficient history
- Client with insufficient history

## 7. Exit criteria

- All critical financial and authorization tests pass.
- No known cross-tenant access issue remains.
- Payment idempotency is verified.
- Reminder eligibility and send-time recheck are verified.
- Main end-to-end workflows pass.
- Test failures and known limitations are documented.
