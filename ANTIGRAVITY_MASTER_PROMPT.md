# Antigravity master prompt — CREDORA

You are working on CREDORA, an India-first Personal Financial Intelligence Platform. Extend the existing application; do not rebuild it or replace the brand.

## Product promise
"Understand your money. Make informed decisions. See what could come next."

The product has three connected engines:
1. Financial Intelligence: understand income, expenses, savings, debt, cash flow and financial behaviour.
2. Decision Intelligence: evaluate borrowing, saving, spending and financial alternatives.
3. Life Impact Intelligence: simulate how decisions could affect the next 6, 12 and 24 months.

Loan discovery is an optional module, not the product's identity.

## Current codebase
- Vite + React + JavaScript.
- `src/main.jsx`: UI and interactions.
- `src/engine.js`: deterministic financial calculations.
- `src/styles.css`: responsive visual system.
- Browser localStorage is used only for prototype persistence.

## Non-negotiable principles
- Do not fabricate live lender offers, rates, eligibility or approvals.
- Do not call the illustrative snapshot a credit score.
- Do not present forecasts as guarantees.
- Keep financial calculations deterministic, testable and auditable; AI may explain calculations but must not invent numeric results.
- Clearly show inputs, assumptions, limitations and timestamps.
- Never ask for bank passwords, OTPs, card PINs or UPI PINs.
- Do not connect financial accounts without explicit informed consent and an approved integration.
- Build for Indian users: INR, Indian number formatting, mobile-first, simple English, with a path to reviewed Hindi and Kannada translations.
- Protect privacy. Minimise data collection and implement consent, access, export and deletion controls before production.
- Keep the interface accessible, responsive and calm. Avoid gambling-like visual cues or pressure to borrow.

## Development rules
1. Inspect the current implementation before changing files.
2. Make small changes and explain which files changed.
3. Add unit tests for every financial formula and edge case.
4. Validate empty, negative, zero, very large and inconsistent inputs.
5. Run `npm run build` after each milestone and report the actual result.
6. Do not claim a test passed unless it was executed.
7. Keep demo/sample data clearly labelled.
8. Preserve the three-engine architecture and make every engine useful independently.

## Roadmap
A. Harden financial profile and calculation logic.
B. Add full amortisation, fee-aware total cost and affordability scenarios.
C. Add backend authentication, consent, database and audit trail.
D. Add explainable AI companion behind a server-side service.
E. Add optional, verified lender data only after legal and partner review.
F. Add multilingual experience and accessibility.
G. Security, privacy, QA and controlled beta.

First task: inspect the project, run it, identify issues, then propose a short implementation plan before editing.
