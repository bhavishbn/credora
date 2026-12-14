# CREDORA — Personal Financial Intelligence MVP

A runnable frontend prototype built around three connected engines:

1. **Financial Intelligence** — financial profile, cash-flow snapshot, debt burden, emergency runway and explanatory insights.
2. **Decision Intelligence** — compares borrowing, saving first, borrowing less and reconsidering an expense.
3. **Life Impact Intelligence** — simplified 6/12/24-month cash-flow scenario simulator with editable stress events.
4. **CREDORA Companion** — rule-based assistant that explains the entered figures and assumptions.

## Run locally

Requirements: Node.js 20.9+ recommended.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## Open in Google Antigravity

1. Extract this ZIP.
2. Open the extracted `credora-intelligence-mvp` folder in Antigravity.
3. Open the terminal and run `npm install`.
4. Run `npm run dev`.
5. Use the app and inspect `src/engine.js` for the deterministic calculations.

## What is functional now

- Responsive navigation and five product areas.
- Editable financial profile with browser-local persistence.
- Financial snapshot and cash-flow calculations.
- EMI calculation and four-path decision comparison.
- Scenario simulation with 6, 12 or 24-month horizon.
- Editable income shock and emergency expense.
- Rule-based companion responses based on user-entered data.

## Important limitations

This is a **frontend MVP prototype**, not a production financial service.

- Data is stored in browser localStorage only. It is not encrypted server storage, shared across devices, or backed up.
- No user accounts, backend, database, lender APIs, bank-account connections, credit-bureau data, payments or loan applications.
- The Financial Snapshot score is an illustrative product indicator, not a credit score, underwriting model or validated financial-health score.
- The future simulator is deliberately simplified. It excludes many real-world effects including inflation, investment returns, taxes, fees, changing expenses and complete loan amortisation.
- The companion is rule-based, not connected to an AI model.
- No loan offer is live or verified.

Before public launch: implement authentication, consent management, encrypted storage, server-side validation, audit logs, data deletion/export, security testing, accessibility, independent calculation review, and Indian legal/regulatory review of the intended operating model. Do not collect bank credentials or sensitive financial data in this prototype.

## Suggested next milestones

### Milestone 2 — Backend foundation
- Supabase Auth and PostgreSQL.
- User-owned financial profiles with row-level security.
- Consent records and audit events.
- Server-side financial calculation endpoints.
- Secure export and delete workflows.

### Milestone 3 — Intelligence quality
- Independently test calculation formulas.
- Add irregular income and expense schedules.
- Add full loan amortisation and fee-aware APR comparison.
- Add scenario assumptions, inflation and uncertainty ranges.
- Add explainable recommendation rules and edge-case handling.

### Milestone 4 — AI and integrations
- AI orchestration using approved data only.
- Retrieval from reviewed financial education content.
- Explicit consent before any financial data connector.
- Verified lender/product data with timestamps and provenance.
- Human support and grievance workflows.

## Product principle

CREDORA should be useful even when the user decides **not** to borrow.
