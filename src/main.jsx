import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { analyseFinances, calculateEmi, compareDecisions, explainProfile, money, simulate } from "./engine";
import { ArrowRight, BarChart3, ChevronRight, Compass, Fingerprint, Orbit, ShieldCheck, Sparkles } from "lucide-react";
import { FinancialHero } from "./components/ui/hero-section";
import "./styles.css";

const initial = { income: 45000, expenses: 18000, debt: 7000, savings: 60000 };
const nav = [
  ["overview", "Overview", BarChart3], ["financial", "Financial DNA", Fingerprint],
  ["decision", "Decision Room", Compass], ["future", "Future Simulator", Orbit],
  ["companion", "AI Companion", Sparkles]
];

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [page, setPage] = useState("overview");
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem("credora-profile")) || initial; } catch { return initial; }
  });
  const [goal, setGoal] = useState({ amount: 200000, rate: 14, tenure: 24, saving: 20000 });
  const [choice, setChoice] = useState("borrow");
  const [horizon, setHorizon] = useState(12);
  const [shock, setShock] = useState(7000);
  const [emergency, setEmergency] = useState(30000);
  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([{ role: "assistant", text: "Hello. I'm CREDORA's financial companion. Ask me to explain your cash flow, compare a decision or understand a simulation. I'll show the assumptions behind every answer." }]);
  const [saved, setSaved] = useState(false);

  const analysis = useMemo(() => analyseFinances(profile), [profile]);
  const decisions = useMemo(() => compareDecisions({ profile, amount: goal.amount, rate: goal.rate, tenure: goal.tenure, savingPerMonth: goal.saving }), [profile, goal]);
  const projection = useMemo(() => simulate({ profile, choice, horizon, loanAmount: goal.amount, annualRate: goal.rate, tenure: goal.tenure, monthlySaving: goal.saving, incomeShock: shock, emergencyExpense: emergency }), [profile, choice, horizon, goal, shock, emergency]);

  function updateProfile(key, value) {
    const next = { ...profile, [key]: Number(value) };
    setProfile(next); localStorage.setItem("credora-profile", JSON.stringify(next)); setSaved(true);
  }
  function updateGoal(key, value) { setGoal(g => ({ ...g, [key]: Number(value) })); }
  function ask() {
    const q = question.trim(); if (!q) return;
    const a = analyseFinances(profile);
    let answer = "";
    const lower = q.toLowerCase();
    if (lower.includes("afford") || lower.includes("emi") || lower.includes("loan")) {
      const emi = calculateEmi(goal.amount, goal.rate, goal.tenure);
      answer = `Using your entered figures, your current monthly surplus is ${money(a.surplus)}. The example loan EMI is ${money(emi)} at ${goal.rate}% annual interest over ${goal.tenure} months. After that EMI, the estimated surplus would be ${money(a.surplus - emi)}. This is a cash-flow illustration, not an approval or a recommendation to borrow.`;
    } else if (lower.includes("save") || lower.includes("saving")) {
      answer = `Your listed savings are ${money(a.savings)} and monthly expenses are ${money(a.expenses)}. That is approximately ${a.emergencyMonths.toFixed(1)} months of expenses. Your current monthly surplus is ${money(a.surplus)}. Consider irregular costs and emergency reserves before allocating all surplus to a goal.`;
    } else if (lower.includes("score") || lower.includes("health")) {
      answer = `Your illustrative CREDORA Financial Snapshot is ${a.score}/100 and your estimated financial pressure is ${a.pressure.toLowerCase()}. This is an educational indicator calculated from your inputs, not a credit score, lender score or validated risk model.`;
    } else {
      answer = `Based on your inputs: income ${money(a.income)}, expenses ${money(a.expenses)}, existing debt payments ${money(a.debt)}, savings ${money(a.savings)} and monthly surplus ${money(a.surplus)}. Try asking whether an EMI fits your cash flow, how much emergency savings you have, or what happens if income falls.`;
    }
    setChat(c => [...c, { role: "user", text: q }, { role: "assistant", text: answer }]); setQuestion("");
  }

  if (showLanding) {
    return <LandingPage onEnter={() => { setPage("overview"); setShowLanding(false); }} />;
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">C</div><div><b>CREDORA</b><small>FINANCIAL INTELLIGENCE</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(([id, label, Icon]) => <button key={id} className={page === id ? "nav-item active" : "nav-item"} onClick={() => setPage(id)}><Icon size={17} strokeWidth={1.8}/>{label}</button>)}</nav>
      <div className="sidebar-bottom"><ShieldCheck size={15}/><div><b>Your data stays here</b><br/><small>Browser-only prototype</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">PERSONAL FINANCE WORKSPACE</span><h1>{nav.find(n => n[0] === page)?.[1]}</h1></div><div className="top-actions"><span className="local-tag">INDIA · INR</span><div className="avatar">U</div></div></header>
      {page === "overview" && <Overview analysis={analysis} setPage={setPage} />}
      {page === "financial" && <Financial profile={profile} update={updateProfile} analysis={analysis} saved={saved} />}
      {page === "decision" && <Decision goal={goal} update={updateGoal} decisions={decisions} profile={profile} />}
      {page === "future" && <Future goal={goal} choice={choice} setChoice={setChoice} horizon={horizon} setHorizon={setHorizon} shock={shock} setShock={setShock} emergency={emergency} setEmergency={setEmergency} projection={projection} />}
      {page === "companion" && <Companion chat={chat} question={question} setQuestion={setQuestion} ask={ask} />}
      <footer>Educational prototype · Calculations use user-entered assumptions · Not a credit score, lender or financial adviser.</footer>
    </main>
  </div>;
}

function Metric({ label, value, note, accent }) {
  return <div className="metric card"><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-note">{note}</div>{accent && <div className="metric-accent"/>}</div>;
}

function LandingPage({ onEnter }) {
  return <main className="public-landing">
    <FinancialHero
      title={<>Ready to Transform Your <br/><span>Financial Future?</span></>}
      description="Understand your money, compare important decisions and see how each choice could shape the months ahead."
      buttonText="Open CREDORA"
      onButtonClick={onEnter}
      imageUrl1="https://cdn.21st.dev/assets/mirror/d7/d7533ad5cde53f489a6fbdc36cccfa46987e961526dcaaad89284f9853767c41.jpg"
      imageUrl2="https://cdn.21st.dev/assets/mirror/00/00f72bf54c03c3849745dc757b127fd8b7828ed3d17045f39da3273618a02529.jpg"
    />
    <section className="public-info" id="information">
      <div className="public-info-heading">
        <span>THE CREDORA APPROACH</span>
        <h2>Make decisions from a clearer picture.</h2>
        <p>CREDORA connects your current financial position with practical decisions and long-term life impact.</p>
      </div>
      <div className="public-info-grid">
        <article><span>01</span><b>Understand</b><h3>Financial Intelligence</h3><p>Build a private financial profile using income, expenses, savings and existing debt payments.</p></article>
        <article><span>02</span><b>Decide</b><h3>Decision Intelligence</h3><p>Compare borrowing, saving, borrowing less and reconsidering a purchase before you commit.</p></article>
        <article><span>03</span><b>Foresee</b><h3>Life Impact</h3><p>Stress-test 6, 12 or 24-month scenarios with income shocks and unexpected expenses.</p></article>
      </div>
      <div className="public-trust">
        <ShieldCheck size={22}/>
        <div><strong>Private by design</strong><p>Prototype values stay in this browser. CREDORA does not connect to bank accounts or collect financial credentials.</p></div>
        <button onClick={onEnter}>Enter workspace <ArrowRight size={17}/></button>
      </div>
    </section>
  </main>;
}

function Overview({ analysis: a, setPage }) {
  return <div className="content">
    <section className="hero"><div><span className="pill">YOUR MONEY, UNDERSTOOD</span><h2>See your finances.<br/><em>Choose with clarity.</em></h2><p>CREDORA connects your current financial picture, the decisions in front of you and the possible futures ahead.</p><button className="primary" onClick={() => setPage("financial")}>Build my Financial DNA <span>→</span></button></div><div className="hero-orbit"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><span>₹</span><small>INTELLIGENCE</small></div><div className="orbit-node node-a">01<br/><small>UNDERSTAND</small></div><div className="orbit-node node-b">02<br/><small>DECIDE</small></div><div className="orbit-node node-c">03<br/><small>FORESEE</small></div></div></section>
    <div className="section-head"><div><span className="eyebrow">YOUR FINANCIAL SNAPSHOT</span><h3>Know where you stand</h3></div><button className="text-button" onClick={() => setPage("financial")}>Edit profile ↗</button></div>
    <div className="metrics-grid"><Metric label="Monthly income" value={money(a.income)} note="User-entered income"/><Metric label="Monthly commitments" value={money(a.expenses + a.debt)} note="Expenses + existing debt"/><Metric label="Monthly surplus" value={money(a.surplus)} note="Before new goals" accent/><Metric label="Emergency runway" value={`${a.emergencyMonths.toFixed(1)} mo`} note="Savings ÷ monthly expenses"/></div>
    <div className="landing-content">
      <div className="two-col"><div className="card panel"><div className="panel-title"><div><span className="eyebrow">ENGINE 01</span><h3>Financial Intelligence</h3></div><span className="round-icon">◉</span></div><p>Understand income, spending, savings and existing commitments in one clear picture.</p><div className="mini-row"><span>Financial snapshot</span><b>{a.score}/100</b></div><div className="progress"><i style={{width:`${a.score}%`}}/></div><button className="secondary" onClick={() => setPage("financial")}>Explore Financial DNA →</button></div><div className="card panel"><div className="panel-title"><div><span className="eyebrow">ENGINE 02</span><h3>Decision Intelligence</h3></div><span className="round-icon">◇</span></div><p>Compare borrowing, saving, borrowing less or reconsidering an expense.</p><div className="mini-row"><span>Decision workspace</span><b>4 pathways</b></div><div className="choice-chips"><span>Borrow</span><span>Save</span><span>Reduce</span><span>Reconsider</span></div><button className="secondary" onClick={() => setPage("decision")}>Open Decision Room →</button></div></div>
      <div className="card banner"><div><span className="eyebrow">ENGINE 03 · LIFE IMPACT</span><h3>Don't just plan for today.<br/>Explore what comes next.</h3><p>Stress-test a decision across 6, 12 or 24 months.</p></div><button className="primary" onClick={() => setPage("future")}>Open Future Simulator →</button></div>
    </div>
  </div>;
}
function Financial({ profile, update, analysis: a, saved }) {
  const fields = [["income","Monthly income"],["expenses","Monthly essential & lifestyle expenses"],["debt","Existing monthly debt payments"],["savings","Current accessible savings"]];
  return <div className="content">
    <div className="intro"><span className="pill">ENGINE 01 · UNDERSTAND</span><h2>Your Financial DNA</h2><p>Start with a simple, honest picture. Enter approximate monthly figures in Indian rupees. You can update them whenever your situation changes.</p></div>
    <div className="two-col align-start"><div className="card form-card"><h3>Build your financial profile</h3>{fields.map(([key,label])=><label className="field" key={key}>{label}<div className="input-wrap"><span>₹</span><input type="number" min="0" value={profile[key]} onChange={e=>update(key,e.target.value)}/></div></label>)}<div className="save-note">{saved ? "✓ Saved locally in this browser" : "Changes save locally as you type."}</div></div><div className="card panel"><span className="eyebrow">YOUR CURRENT PICTURE</span><div className="score-ring" style={{"--score":`${a.score}%`}}><div><b>{a.score}</b><small>/ 100</small></div></div><h3 className="center">Illustrative Financial Snapshot</h3><div className="snapshot-list"><div><span>Monthly surplus</span><b>{money(a.surplus)}</b></div><div><span>Debt payment / income</span><b>{a.debtBurden.toFixed(1)}%</b></div><div><span>Expense / income</span><b>{a.expenseRatio.toFixed(1)}%</b></div><div><span>Emergency runway</span><b>{a.emergencyMonths.toFixed(1)} months</b></div><div><span>Estimated pressure</span><b className={a.pressure==="High"?"danger":""}>{a.pressure}</b></div></div></div></div>
    <div className="card insight-card"><h3>What your numbers may be telling you</h3>{explainProfile(profile).map((m,i)=><p key={i}><span className="insight-bullet">{i+1}</span>{m}</p>)}</div>
  </div>;
}
function Decision({ goal, update, decisions, profile }) {
  return <div className="content"><div className="intro"><span className="pill">ENGINE 02 · DECIDE</span><h2>Welcome to the Decision Room.</h2><p>Start with the amount you need. CREDORA will compare possible paths—not just loans.</p></div>
    <div className="card form-card goal-form"><h3>Define your goal</h3><div className="goal-fields"><label className="field">Amount needed<input type="number" value={goal.amount} onChange={e=>update("amount",e.target.value)}/></label><label className="field">Illustrative annual interest (%)<input type="number" value={goal.rate} onChange={e=>update("rate",e.target.value)}/></label><label className="field">Loan tenure (months)<input type="number" value={goal.tenure} onChange={e=>update("tenure",e.target.value)}/></label><label className="field">Monthly saving target<input type="number" value={goal.saving} onChange={e=>update("saving",e.target.value)}/></label></div></div>
    <div className="section-head"><div><span className="eyebrow">FOUR POSSIBLE PATHS</span><h3>Compare the trade-offs</h3></div></div>
    <div className="decision-grid">{decisions.map((d,i)=><div className={`card decision-card ${i===3?"soft":""}`} key={d.id}><div className="decision-number">0{i+1}</div><h3>{d.title}</h3><p>{d.detail}</p>{d.id==="save"?<><div className="decision-big">{d.months} months</div><small>Estimated time to reach goal</small></>:<><div className="decision-big">{money(d.monthly)}<small>/ month</small></div><small>{d.id==="reconsider"?"No new monthly payment":"Illustrative monthly amount"}</small></>}<div className="decision-divider"/><div className="decision-foot"><span>Surplus after plan</span><b className={d.impact<0?"danger":""}>{money(d.impact)}</b></div><span className={`status ${d.comfortable?"status-good":"status-warn"}`}>{d.comfortable?"More monthly buffer":"Tight monthly buffer"}</span></div>)}</div>
    <div className="notice">Decision support, not a personalised financial recommendation. Results depend on the figures and assumptions entered. Loan fees, taxes, insurance, rate changes and other costs must be added before comparing real offers.</div>
  </div>;
}
function Future({ goal, choice, setChoice, horizon, setHorizon, shock, setShock, emergency, setEmergency, projection }) {
  const max = Math.max(1, ...projection.rows.map(r=>r.cash));
  return <div className="content"><div className="intro"><span className="pill">ENGINE 03 · FORESEE</span><h2>Meet your Future Me Simulator.</h2><p>Explore how a financial choice may affect your cash position over time. Change assumptions and stress-test the plan.</p></div>
    <div className="sim-layout"><div className="card form-card"><h3>Choose a scenario</h3><div className="scenario-options">{[["borrow","Borrow now"],["save","Save first"],["smaller","Borrow a smaller amount"]].map(([id,label])=><button key={id} onClick={()=>setChoice(id)} className={choice===id?"scenario active":"scenario"}>{label}<span>{choice===id?"●":"○"}</span></button>)}</div><label className="field">Projection horizon<select value={horizon} onChange={e=>setHorizon(Number(e.target.value))}><option value="6">6 months</option><option value="12">12 months</option><option value="24">24 months</option></select></label><label className="field">Income reduction in month 3<input type="number" value={shock} onChange={e=>setShock(Number(e.target.value))}/></label><label className="field">Emergency expense in month 5<input type="number" value={emergency} onChange={e=>setEmergency(Number(e.target.value))}/></label><div className="notice small">Stress events are deliberately illustrative. Edit them to test your own assumptions.</div></div>
    <div className="card projection-card"><span className="eyebrow">PROJECTED CASH POSITION</span><div className="projection-value">{money(projection.endingCash)}</div><p>Estimated cash remaining at month {horizon}, under the selected assumptions.</p><div className="chart">{projection.rows.map(r=><div className="bar-wrap" key={r.month}><div className="bar" title={`Month ${r.month}: ${money(r.cash)}`} style={{height:`${Math.max(3,(r.cash/max)*100)}%`}}/><small>{r.month}</small></div>)}</div><div className="chart-legend"><span><i/>Projected cash balance</span><span>Month →</span></div><div className="projection-stats"><div><small>Estimated monthly payment</small><b>{money(projection.emi)}</b></div><div><small>Projected remaining debt</small><b>{money(projection.endingDebt)}</b></div><div><small>Stress signal</small><b className={projection.firstStressMonth?"danger":"positive"}>{projection.firstStressMonth?`Month ${projection.firstStressMonth}`:"No negative monthly flow"}</b></div></div></div></div>
    <div className="notice">Simplified cash-flow illustration, not a full amortisation or investment forecast. It assumes unchanged baseline expenses, excludes taxes, returns, inflation, fees and unlisted events, and uses a simplified debt balance. Do not rely on it as a guarantee of future affordability.</div>
  </div>;
}
function Companion({ chat, question, setQuestion, ask }) {
  const suggestions=["Can I afford the example loan?","How much emergency savings do I have?","Explain my financial health snapshot."];
  return <div className="content"><div className="intro"><span className="pill">CREDORA COMPANION</span><h2>Ask better questions about your money.</h2><p>A transparent prototype assistant that explains the calculations using your entered information.</p></div><div className="card chat-card"><div className="chat-head"><div className="assistant-avatar">✳</div><div><b>CREDORA Companion</b><small>Rule-based prototype · No external AI connection</small></div><span className="online-dot"/></div><div className="chat-messages">{chat.map((m,i)=><div className={`message ${m.role}`} key={i}>{m.text}</div>)}</div><div className="suggestions">{suggestions.map(s=><button key={s} onClick={()=>setQuestion(s)}>{s}</button>)}</div><form className="chat-input" onSubmit={e=>{e.preventDefault();ask();}}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about your finances..."/><button className="primary" type="submit">Ask ↗</button></form></div><div className="notice">This companion is not connected to a large language model and does not access bank accounts. Its responses are generated from simple rules and the information entered in this prototype.</div></div>;
}

createRoot(document.getElementById("root")).render(<App />);
