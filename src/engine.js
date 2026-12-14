// CREDORA deterministic financial engine.
// All calculations are estimates based on user-entered assumptions.
// This is not a credit score, lending decision, or financial advice.

export const money = (n) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number.isFinite(n) ? n : 0);

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export function analyseFinances(p) {
  const income = Math.max(0, Number(p.income) || 0);
  const expenses = Math.max(0, Number(p.expenses) || 0);
  const debt = Math.max(0, Number(p.debt) || 0);
  const savings = Math.max(0, Number(p.savings) || 0);
  const surplus = income - expenses - debt;
  const savingsRate = income > 0 ? (savings / Math.max(income, 1)) * 100 : 0;
  const debtBurden = income > 0 ? (debt / income) * 100 : 0;
  const expenseRatio = income > 0 ? (expenses / income) * 100 : 0;
  const emergencyMonths = expenses > 0 ? savings / expenses : 0;
  const pressure = surplus < 0 ? "High" : debtBurden > 40 || emergencyMonths < 1 ? "Elevated" : surplus / Math.max(income, 1) < 0.15 ? "Moderate" : "Lower";
  const score = clamp(Math.round(
    50 + (surplus / Math.max(income, 1)) * 35
    + Math.min(emergencyMonths, 6) * 3
    - debtBurden * 0.45
  ), 0, 100);
  return { income, expenses, debt, savings, surplus, savingsRate, debtBurden, expenseRatio, emergencyMonths, pressure, score };
}

export function calculateEmi(principal, annualRate, months) {
  const P = Math.max(0, Number(principal) || 0);
  const n = Math.max(1, Number(months) || 1);
  const r = Math.max(0, Number(annualRate) || 0) / 1200;
  if (r === 0) return P / n;
  return P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
}

export function simulate({ profile, choice, horizon, loanAmount, annualRate, tenure, monthlySaving, incomeShock, emergencyExpense }) {
  const base = analyseFinances(profile);
  const months = Number(horizon);
  const emi = calculateEmi(loanAmount, annualRate, tenure);
  const saving = Math.max(0, Number(monthlySaving) || 0);
  let cash = base.savings;
  let debtBalance = choice === "borrow" ? Number(loanAmount) : choice === "smaller" ? Number(loanAmount) * 0.5 : 0;
  const actualEmi = choice === "borrow" ? emi : choice === "smaller" ? calculateEmi(Number(loanAmount) * 0.5, annualRate, tenure) : 0;
  const rows = [];
  let firstStressMonth = null;

  for (let m = 1; m <= months; m++) {
    const shock = m === 3 ? Number(incomeShock || 0) : 0;
    const emergency = m === 5 ? Number(emergencyExpense || 0) : 0;
    const monthIncome = Math.max(0, base.income - shock);
    const monthlySavingOut = choice === "save" ? saving : 0;
    const net = monthIncome - base.expenses - base.debt - actualEmi - monthlySavingOut;
    cash = Math.max(0, cash + net - emergency);
    if (net < 0 && firstStressMonth === null) firstStressMonth = m;
    if (choice !== "save" && debtBalance > 0) debtBalance = Math.max(0, debtBalance - Math.max(0, actualEmi - (debtBalance * (Number(annualRate) / 1200))));
    rows.push({ month: m, cash, debt: debtBalance, net, emergency });
  }
  return { rows, endingCash: cash, endingDebt: debtBalance, emi: actualEmi, firstStressMonth, totalPaid: actualEmi * months };
}

export function compareDecisions({ profile, amount, rate, tenure, savingPerMonth }) {
  const p = analyseFinances(profile);
  const emi = calculateEmi(amount, rate, tenure);
  const smallerEmi = calculateEmi(amount * 0.5, rate, tenure);
  const options = [
    { id: "borrow", title: "Borrow now", detail: "Access the full amount immediately.", monthly: emi, total: emi * tenure, impact: p.surplus - emi },
    { id: "save", title: "Save first", detail: "Build the amount gradually without new debt.", monthly: savingPerMonth, total: savingPerMonth * Math.ceil(amount / Math.max(1, savingPerMonth)), impact: p.surplus - savingPerMonth, months: Math.ceil(amount / Math.max(1, savingPerMonth)) },
    { id: "smaller", title: "Borrow less", detail: "Use partial savings and reduce the loan requirement.", monthly: smallerEmi, total: smallerEmi * tenure, impact: p.surplus - smallerEmi },
    { id: "reconsider", title: "Reconsider the expense", detail: "Delay, reduce or redesign the purchase if it is not urgent.", monthly: 0, total: 0, impact: p.surplus }
  ];
  return options.map(o => ({ ...o, comfortable: o.impact >= p.income * 0.15 }));
}

export function explainProfile(p) {
  const a = analyseFinances(p);
  const messages = [];
  if (a.surplus < 0) messages.push("Your entered monthly commitments exceed your income. Avoid adding a new repayment until you understand and address the shortfall.");
  else if (a.surplus < a.income * 0.15) messages.push("Your remaining monthly surplus is relatively limited. A new EMI could reduce your flexibility.");
  else messages.push("Your entered income currently exceeds listed expenses and debt payments. Keep a buffer for irregular costs before committing to a new EMI.");
  if (a.emergencyMonths < 1) messages.push("Your listed savings cover less than one month of expenses. Consider building an emergency reserve.");
  if (a.debtBurden > 40) messages.push("Existing debt payments use a large share of your income. Review total obligations before taking on more debt.");
  messages.push("This is an educational estimate based only on the information entered. It is not a lender eligibility result or a professional financial assessment.");
  return messages;
}
