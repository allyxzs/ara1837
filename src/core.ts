// core.ts — ARA 1837 Group Trip Coordinator: fair split, decisions, meeting points.
export type Expense = { payer: string; amount: number; label: string; split?: string[] };
export type Decision = { topic: string; options: Record<string, number> };
export type Meeting = { name: string; time: string; arrived: number; total: number };
export type Input = { trip?: string; members: string[]; expenses: Expense[]; decisions?: Decision[]; meetings?: Meeting[] };
export type Card = { k: string; v: string };

export const DEMO: Input = {
  trip: "Lisbon long weekend (fictional)",
  members: ["Ana", "Bruno", "Carla", "Diego"],
  expenses: [
    { payer: "Ana", amount: 480, label: "Hotel" },
    { payer: "Bruno", amount: 132, label: "Meals" },
    { payer: "Carla", amount: 64, label: "Transport" },
    { payer: "Diego", amount: 96, label: "Tickets" },
  ],
  decisions: [{ topic: "Dinner", options: { "Market dinner": 3, "Rooftop dinner": 1 } }],
  meetings: [{ name: "Station clock", time: "18:30", arrived: 3, total: 4 }],
};

const cents = (x: number): number => Math.round(x * 100);
const money = (c: number): string => (c / 100).toFixed(2);

export function analyze(input: Input) {
  const members = [...new Set((input.members || []).filter(Boolean))];
  const paid = new Map<string, number>(members.map((m) => [m, 0]));
  const share = new Map<string, number>(members.map((m) => [m, 0]));
  let total = 0;
  const items: string[] = [];
  for (const e of input.expenses || []) {
    const who = (e.split && e.split.length ? e.split : members).filter((m) => paid.has(m));
    if (!who.length || !paid.has(e.payer)) continue;
    const amt = cents(e.amount);
    total += amt;
    paid.set(e.payer, (paid.get(e.payer) || 0) + amt);
    const each = Math.floor(amt / who.length);
    let rest = amt - each * who.length;
    for (const m of who) {
      share.set(m, (share.get(m) || 0) + each + (rest-- > 0 ? 1 : 0));
    }
    items.push(`${e.label} · ${money(amt)} paid by ${e.payer} · split ${who.length} ways`);
  }
  const balances: Record<string, number> = {};
  for (const m of members) balances[m] = ((paid.get(m) || 0) - (share.get(m) || 0)) / 100;
  // minimal greedy settlements
  const debtors = members.map((m) => [m, cents(balances[m])] as [string, number]).filter(([, v]) => v < 0).sort((x, y) => x[1] - y[1]);
  const creditors = members.map((m) => [m, cents(balances[m])] as [string, number]).filter(([, v]) => v > 0).sort((x, y) => y[1] - x[1]);
  const settlements: string[] = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(-debtors[i][1], creditors[j][1]);
    if (pay > 0) settlements.push(`${debtors[i][0]} → ${creditors[j][0]} · ${money(pay)}`);
    debtors[i][1] += pay; creditors[j][1] -= pay;
    if (debtors[i][1] === 0) i++;
    if (creditors[j][1] === 0) j++;
  }
  const decisions = (input.decisions || []).map((dec) => {
    const opts = Object.entries(dec.options || {}).sort((x, y) => y[1] - x[1]);
    const tie = opts.length > 1 && opts[0][1] === opts[1][1];
    return { topic: dec.topic, winner: tie || !opts.length ? "" : opts[0][0], votes: opts.length ? opts[0][1] : 0, tie };
  });
  for (const dec of decisions) items.push(`Decision · ${dec.topic} · ${dec.tie ? "TIE" : dec.winner + " (" + dec.votes + " votes)"}`);
  const meetings = input.meetings || [];
  let arrived = 0, expected = 0;
  for (const m of meetings) {
    arrived += Math.min(m.arrived, m.total); expected += m.total;
    items.push(`Meeting · ${m.name} ${m.time} · ${m.arrived}/${m.total} arrived`);
  }
  for (const s of settlements) items.push("Settle · " + s);
  const meetingPct = expected ? Math.round((100 * arrived) / expected) : 100;
  const decidedPct = decisions.length ? Math.round((100 * decisions.filter((x) => !x.tie).length) / decisions.length) : 100;
  const score = Math.round(0.4 * meetingPct + 0.4 * decidedPct + (total > 0 ? 20 : 0));
  const alerts: string[] = [];
  if (decisions.some((x) => x.tie)) alerts.push("alert_tie");
  if (expected && arrived < expected) alerts.push("alert_waiting");
  alerts.push(settlements.length ? "alert_settle" : "all_settled");
  const winner = decisions.length ? (decisions[0].tie ? "@tie" : decisions[0].winner) : "—";
  const cards: Card[] = [
    { k: "score", v: String(score) },
    { k: "total", v: money(total) },
    { k: "per_person", v: members.length ? money(Math.round(total / members.length)) : "0.00" },
    { k: "members", v: String(members.length) },
    { k: "settlements", v: String(settlements.length) },
    { k: "winner", v: winner },
    { k: "meeting", v: meetingPct + "%" },
  ];
  return { score, total: total / 100, per_person: members.length ? total / 100 / members.length : 0,
    balances, settlements, decisions, meeting_pct: meetingPct, cards, items, alerts };
}

export function report(r: ReturnType<typeof analyze>): string {
  let s = "ARA 1837 — Group Trip Coordinator (demo, 2026-12-18)\n";
  for (const it of r.items) s += "- " + it + "\n";
  s += `score ${r.score} · shared total ${r.total.toFixed(2)} · per person ${r.per_person.toFixed(2)} · ${r.settlements.length} settlement transfers · meeting ${r.meeting_pct}%\n`;
  return s;
}

export function graficoSvg(r: ReturnType<typeof analyze>): string {
  const entries = Object.entries(r.balances);
  const max = Math.max(1, ...entries.map(([, v]) => Math.abs(v)));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" font-family="system-ui,sans-serif">\n`;
  s += `<rect width="760" height="420" rx="24" fill="#070b14"/>\n`;
  s += `<text x="36" y="52" fill="#f8fafc" font-size="24" font-weight="700">ARA 1837 — balances after split</text>\n`;
  entries.forEach(([name, v], idx) => {
    const y = 96 + idx * 76;
    const w = (280 * Math.abs(v)) / max;
    const x = v >= 0 ? 380 : 380 - w;
    const color = v >= 0 ? "#4ade80" : "#38bdf8";
    s += `<text x="36" y="${y + 22}" fill="#cbd5e1" font-size="17">${name}</text>\n`;
    s += `<line x1="380" y1="${y - 8}" x2="380" y2="${y + 40}" stroke="#ffffff" opacity="0.25"/>\n`;
    s += `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="28" rx="14" fill="${color}"/>\n`;
    s += `<text x="676" y="${y + 22}" fill="#f8fafc" font-size="17" font-weight="700">${v.toFixed(2)}</text>\n`;
  });
  return s + "</svg>\n";
}
