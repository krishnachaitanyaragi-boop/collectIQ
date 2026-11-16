# CollectIQ — Development Roadmap

Suggested duration: approximately 6–8 weeks depending on experience and daily availability. This is a planning estimate, not a guarantee.

## Milestone 0 — Preparation
- Confirm requirements and scope.
- Create GitHub repository.
- Install Node.js LTS and package manager.
- Create Next.js App Router project with TypeScript.
- Configure linting and formatting.
- Create Supabase project.
- Add environment variable template.
- Create initial README.

**Exit criteria:** App runs locally and connects securely to Supabase.

## Milestone 1 — Foundation and authentication
- Configure Supabase SSR/client usage.
- Build login, registration and password reset.
- Create profile, workspace and membership migrations.
- Build onboarding and workspace selection.
- Implement server-side permission helpers.
- Add RLS policies and tests.

**Exit criteria:** Users can create and access only authorized workspaces.

## Milestone 2 — Clients and invoices
- Client CRUD and archive.
- Invoice draft creation.
- Invoice items and calculations.
- Issue/void workflow.
- Invoice listing, filters and detail page.
- PDF invoice generation.

**Exit criteria:** A user can create and issue a valid invoice for a client.

## Milestone 3 — Payments and financial integrity
- Payment recording.
- Partial and full payment handling.
- Idempotency.
- Payment history and receipts.
- Transactional balance updates.
- Audit events.

**Exit criteria:** Financial calculations pass unit and integration tests.

## Milestone 4 — Dashboard and analytics
- Outstanding and overdue calculations.
- Aging buckets.
- Collection trends.
- DSO with documented period definition.
- Collection efficiency.
- CSV export.

**Exit criteria:** Dashboard values are derived from persisted test data.

## Milestone 5 — Risk intelligence and AI
- Risk factor calculation.
- Insufficient-data handling.
- Risk history and explanations.
- Gemini server-side integration.
- Structured prompt and output validation.
- Reminder drafting.

**Exit criteria:** AI drafts use trusted facts and cannot change financial state.

## Milestone 6 — Automation and email
- Configure collection rules.
- Create Trigger.dev jobs.
- Add reminder approval queue.
- Integrate Resend.
- Add provider webhooks.
- Implement deduplication and retries.
- Recheck invoice eligibility before sending.

**Exit criteria:** End-to-end reminder workflow passes with test recipients.

## Milestone 7 — Advanced features
- Cash-flow estimate.
- AI finance assistant.
- Dispute management.
- Advanced reports.

**Exit criteria:** Advanced features work with authorization and documented assumptions.

## Milestone 8 — Hardening and release
- Run unit, integration and E2E suites.
- Test RLS and role permissions.
- Add error monitoring/logging.
- Prepare staging and production environments.
- Deploy Vercel application.
- Prepare seed/demo dataset.
- Complete academic documentation.

**Exit criteria:** Repeatable demonstration and documented known limitations.

## Development rules

1. Build one module at a time.
2. Create database migrations before relying on a new table.
3. Add validation and authorization to every mutation.
4. Write tests for financial rules before UI polish.
5. Do not use hardcoded fake metrics in the final demo.
6. Keep secrets out of Git.
7. Update documentation when a design decision changes.
