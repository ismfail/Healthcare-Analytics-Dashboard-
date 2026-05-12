"use client";

import { useMemo, useState } from "react";
import { Activity, BedDouble, Bot, Building2, CircleDollarSign, FileWarning, LockKeyhole, Send, Stethoscope, UsersRound } from "lucide-react";

type FacilityId = "ridgeview" | "cedar-house" | "lakeside" | "northstar";
type Payer = "Commercial" | "Medicaid" | "Medicare" | "Self Pay" | "Grant";
type ClaimStatus = "Clean" | "Denied" | "Appealed" | "Overdue" | "Paid";

type Facility = { id: FacilityId; name: string; city: string; program: string; beds: number };
type Metric = { month: string; label: string; facilityId: FacilityId; admissions: number; census: number; beds: number; discharges: number; revenue: number; deniedClaims: number; billingLag: number; authPending: number };
type Claim = { id: string; patient: string; patientId: string; facilityId: FacilityId; payer: Payer; status: ClaimStatus; amount: number; daysInAr: number; reason: string };
type Patient = { id: string; name: string; facilityId: FacilityId; program: string; payer: Payer; status: string; authDays: number; risk: "Low" | "Medium" | "High" };

const facilities: Facility[] = [
  { id: "ridgeview", name: "Ridgeview Detox Center", city: "Columbus", program: "Detox", beds: 96 },
  { id: "cedar-house", name: "Cedar House Residential", city: "Dayton", program: "Residential", beds: 82 },
  { id: "lakeside", name: "Lakeside Recovery IOP", city: "Cleveland", program: "IOP", beds: 64 },
  { id: "northstar", name: "Northstar MAT Clinic", city: "Akron", program: "MAT", beds: 54 }
];

const metrics: Metric[] = [
  { month: "2026-04", label: "Apr", facilityId: "ridgeview", admissions: 34, census: 75, beds: 96, discharges: 45, revenue: 735000, deniedClaims: 27, billingLag: 16.9, authPending: 16 },
  { month: "2026-05", label: "May", facilityId: "ridgeview", admissions: 39, census: 80, beds: 96, discharges: 37, revenue: 791000, deniedClaims: 22, billingLag: 14.7, authPending: 12 },
  { month: "2026-06", label: "Jun", facilityId: "ridgeview", admissions: 42, census: 84, beds: 96, discharges: 39, revenue: 826000, deniedClaims: 19, billingLag: 12.9, authPending: 9 },
  { month: "2026-04", label: "Apr", facilityId: "cedar-house", admissions: 28, census: 62, beds: 82, discharges: 40, revenue: 542000, deniedClaims: 29, billingLag: 19.4, authPending: 17 },
  { month: "2026-05", label: "May", facilityId: "cedar-house", admissions: 31, census: 66, beds: 82, discharges: 33, revenue: 584000, deniedClaims: 24, billingLag: 18.1, authPending: 14 },
  { month: "2026-06", label: "Jun", facilityId: "cedar-house", admissions: 33, census: 67, beds: 82, discharges: 30, revenue: 606000, deniedClaims: 21, billingLag: 16.3, authPending: 11 },
  { month: "2026-04", label: "Apr", facilityId: "lakeside", admissions: 56, census: 51, beds: 64, discharges: 54, revenue: 463000, deniedClaims: 14, billingLag: 10.1, authPending: 6 },
  { month: "2026-05", label: "May", facilityId: "lakeside", admissions: 61, census: 54, beds: 64, discharges: 55, revenue: 498000, deniedClaims: 12, billingLag: 9.2, authPending: 4 },
  { month: "2026-06", label: "Jun", facilityId: "lakeside", admissions: 64, census: 56, beds: 64, discharges: 58, revenue: 522000, deniedClaims: 10, billingLag: 8.4, authPending: 3 },
  { month: "2026-04", label: "Apr", facilityId: "northstar", admissions: 45, census: 47, beds: 54, discharges: 41, revenue: 406000, deniedClaims: 11, billingLag: 8.8, authPending: 5 },
  { month: "2026-05", label: "May", facilityId: "northstar", admissions: 48, census: 48, beds: 54, discharges: 42, revenue: 428000, deniedClaims: 10, billingLag: 8.2, authPending: 4 },
  { month: "2026-06", label: "Jun", facilityId: "northstar", admissions: 51, census: 49, beds: 54, discharges: 45, revenue: 454000, deniedClaims: 8, billingLag: 7.4, authPending: 3 }
];

const claims: Claim[] = [
  { id: "CLM-1052", patient: "Monica T.", patientId: "PT-0117", facilityId: "cedar-house", payer: "Medicaid", status: "Appealed", amount: 22100, daysInAr: 44, reason: "Level-of-care documentation" },
  { id: "CLM-1048", patient: "Simone H.", patientId: "PT-0091", facilityId: "cedar-house", payer: "Medicaid", status: "Denied", amount: 18400, daysInAr: 38, reason: "Prior authorization missing" },
  { id: "CLM-1118", patient: "Rachel B.", patientId: "PT-0142", facilityId: "cedar-house", payer: "Medicaid", status: "Overdue", amount: 17600, daysInAr: 34, reason: "Concurrent review pending" },
  { id: "CLM-1061", patient: "Daniel R.", patientId: "PT-0104", facilityId: "ridgeview", payer: "Commercial", status: "Overdue", amount: 12850, daysInAr: 31, reason: "Pending payer response" },
  { id: "CLM-1076", patient: "Elijah P.", patientId: "PT-0122", facilityId: "ridgeview", payer: "Medicaid", status: "Denied", amount: 9400, daysInAr: 29, reason: "Eligibility mismatch" },
  { id: "CLM-1093", patient: "Nora K.", patientId: "PT-0128", facilityId: "lakeside", payer: "Commercial", status: "Clean", amount: 6800, daysInAr: 8, reason: "None" },
  { id: "CLM-1104", patient: "Malik S.", patientId: "PT-0132", facilityId: "northstar", payer: "Medicare", status: "Paid", amount: 5200, daysInAr: 4, reason: "None" }
];

const patients: Patient[] = [
  { id: "PT-0091", name: "Simone H.", facilityId: "cedar-house", program: "Residential", payer: "Medicaid", status: "Pending auth", authDays: 14, risk: "High" },
  { id: "PT-0117", name: "Monica T.", facilityId: "cedar-house", program: "Residential", payer: "Medicaid", status: "Active", authDays: 21, risk: "High" },
  { id: "PT-0104", name: "Daniel R.", facilityId: "ridgeview", program: "Detox", payer: "Commercial", status: "Active", authDays: 7, risk: "Medium" },
  { id: "PT-0128", name: "Nora K.", facilityId: "lakeside", program: "IOP", payer: "Commercial", status: "Active", authDays: 18, risk: "Low" },
  { id: "PT-0132", name: "Malik S.", facilityId: "northstar", program: "MAT", payer: "Medicare", status: "Active", authDays: 30, risk: "Low" }
];

const payers: (Payer | "all")[] = ["all", "Commercial", "Medicaid", "Medicare", "Self Pay", "Grant"];
const statuses: (ClaimStatus | "all")[] = ["all", "Clean", "Denied", "Appealed", "Overdue", "Paid"];
const months = ["all", "2026-04", "2026-05", "2026-06"];

function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function compactMoney(value: number) {
  return value >= 1000000 ? `$${(value / 1000000).toFixed(1)}M` : `$${Math.round(value / 1000)}K`;
}

function pct(value: number) {
  return `${Math.round(value * 100)}%`;
}

function badgeClass(value: string) {
  if (["Paid", "Clean", "Low"].includes(value)) return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (["Denied", "High"].includes(value)) return "border-rose-200 bg-rose-50 text-rose-700";
  return "border-amber-200 bg-amber-50 text-amber-800";
}

export default function Home() {
  const [facility, setFacility] = useState<FacilityId | "all">("all");
  const [month, setMonth] = useState("all");
  const [payer, setPayer] = useState<Payer | "all">("all");
  const [status, setStatus] = useState<ClaimStatus | "all">("all");
  const [hipaaSafe, setHipaaSafe] = useState(true);
  const [question, setQuestion] = useState("Why did occupancy drop in April?");
  const [answer, setAnswer] = useState("Ask the analyst to explain occupancy, billing delay, payer denials, or weekly risks.");
  const [evidence, setEvidence] = useState<string[]>([]);

  const scopedMetrics = useMemo(() => metrics.filter((row) => (facility === "all" || row.facilityId === facility) && (month === "all" || row.month === month)), [facility, month]);
  const scopedClaims = useMemo(() => claims.filter((claim) => (facility === "all" || claim.facilityId === facility) && (payer === "all" || claim.payer === payer) && (status === "all" || claim.status === status)), [facility, payer, status]);
  const scopedPatients = useMemo(() => patients.filter((patient) => (facility === "all" || patient.facilityId === facility) && (payer === "all" || patient.payer === payer)), [facility, payer]);

  const totals = useMemo(() => {
    const beds = scopedMetrics.reduce((sum, row) => sum + row.beds, 0);
    const census = scopedMetrics.reduce((sum, row) => sum + row.census, 0);
    return {
      occupancy: beds ? census / beds : 0,
      admissions: scopedMetrics.reduce((sum, row) => sum + row.admissions, 0),
      discharges: scopedMetrics.reduce((sum, row) => sum + row.discharges, 0),
      revenue: scopedMetrics.reduce((sum, row) => sum + row.revenue, 0),
      denied: scopedMetrics.reduce((sum, row) => sum + row.deniedClaims, 0),
      lag: scopedMetrics.length ? scopedMetrics.reduce((sum, row) => sum + row.billingLag, 0) / scopedMetrics.length : 0
    };
  }, [scopedMetrics]);

  const facilityRows = facilities.map((site) => {
    const rows = metrics.filter((row) => row.facilityId === site.id && (month === "all" || row.month === month));
    const beds = rows.reduce((sum, row) => sum + row.beds, 0);
    const census = rows.reduce((sum, row) => sum + row.census, 0);
    return {
      site,
      occupancy: beds ? census / beds : 0,
      admissions: rows.reduce((sum, row) => sum + row.admissions, 0),
      revenue: rows.reduce((sum, row) => sum + row.revenue, 0),
      denied: rows.reduce((sum, row) => sum + row.deniedClaims, 0),
      lag: rows.length ? rows.reduce((sum, row) => sum + row.billingLag, 0) / rows.length : 0
    };
  });

  async function askAnalyst(nextQuestion = question) {
    const response = await fetch("/api/analyst", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: nextQuestion, facility })
    });
    const data = await response.json();
    setQuestion(nextQuestion);
    setAnswer(data.answer);
    setEvidence([...(data.evidence ?? []), ...(data.nextActions ?? []).map((item: string) => `Action: ${item}`)]);
  }

  const chartRows = month === "all" ? ["2026-04", "2026-05", "2026-06"].map((date) => {
    const rows = metrics.filter((row) => row.month === date && (facility === "all" || row.facilityId === facility));
    const beds = rows.reduce((sum, row) => sum + row.beds, 0);
    const census = rows.reduce((sum, row) => sum + row.census, 0);
    return { label: rows[0]?.label ?? date, occupancy: beds ? census / beds : 0, revenue: rows.reduce((sum, row) => sum + row.revenue, 0) };
  }) : scopedMetrics.map((row) => ({ label: facilities.find((site) => site.id === row.facilityId)?.name.split(" ")[0] ?? row.label, occupancy: row.census / row.beds, revenue: row.revenue }));

  const maxRevenue = Math.max(...chartRows.map((row) => row.revenue), 1);

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-11 items-center justify-center rounded-lg bg-clinical text-white"><Stethoscope /></div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-normal">Rehab Operations Dashboard</h1>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">Mock healthcare data</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">Census, revenue cycle, payer risk, and AI-assisted operating insight.</p>
            </div>
          </div>
          <button onClick={() => setHipaaSafe(!hipaaSafe)} className="inline-flex h-10 items-center gap-2 rounded-md border bg-white px-3 text-sm font-medium shadow-sm">
            <LockKeyhole className="size-4" /> {hipaaSafe ? "HIPAA-safe: masked" : "HIPAA-safe: visible"}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5">
        <section className="grid gap-3 rounded-lg border bg-white p-4 shadow-panel md:grid-cols-4">
          <Select label="Facility" value={facility} onChange={(value) => setFacility(value as FacilityId | "all")} options={["all", ...facilities.map((site) => site.id)]} display={(value) => value === "all" ? "All facilities" : facilities.find((site) => site.id === value)?.name ?? value} />
          <Select label="Month" value={month} onChange={setMonth} options={months} display={(value) => value === "all" ? "Apr-Jun 2026" : value} />
          <Select label="Payer" value={payer} onChange={(value) => setPayer(value as Payer | "all")} options={payers} display={(value) => value === "all" ? "All payers" : value} />
          <Select label="Claim status" value={status} onChange={(value) => setStatus(value as ClaimStatus | "all")} options={statuses} display={(value) => value === "all" ? "All statuses" : value} />
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <Kpi icon={<BedDouble className="size-5" />} label="Occupancy" value={pct(totals.occupancy)} detail={totals.occupancy >= 0.85 ? "At target" : "Below target"} />
          <Kpi icon={<UsersRound className="size-5" />} label="Admissions" value={totals.admissions.toLocaleString()} detail={`${totals.discharges} discharges`} />
          <Kpi icon={<CircleDollarSign className="size-5" />} label="Net revenue" value={compactMoney(totals.revenue)} detail="Selected period" />
          <Kpi icon={<FileWarning className="size-5" />} label="Denied claims" value={totals.denied.toLocaleString()} detail="Rev-cycle queue" />
          <Kpi icon={<Activity className="size-5" />} label="Billing lag" value={`${totals.lag.toFixed(1)}d`} detail={totals.lag > 15 ? "Needs attention" : "Stable"} />
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <Panel title="Occupancy and Revenue Trend">
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-4">
                {chartRows.map((row) => <Bar key={row.label} label={row.label} value={pct(row.occupancy)} width={Math.max(8, row.occupancy * 100)} color="bg-clinical" />)}
              </div>
              <div className="space-y-4">
                {chartRows.map((row) => <Bar key={row.label} label={row.label} value={compactMoney(row.revenue)} width={Math.max(8, (row.revenue / maxRevenue) * 100)} color="bg-skyline" />)}
              </div>
            </div>
          </Panel>

          <Panel title="AI Analyst">
            <div className="mb-3 flex flex-wrap gap-2">
              {["Why did occupancy drop in April?", "Which facility had the worst billing delay?", "Summarize the biggest risks this week.", "Which payer is driving denials?"].map((prompt) => <button key={prompt} onClick={() => void askAnalyst(prompt)} className="rounded-md border bg-white px-2 py-1 text-xs font-medium hover:bg-slate-50">{prompt}</button>)}
            </div>
            <textarea value={question} onChange={(event) => setQuestion(event.target.value)} className="min-h-24 w-full rounded-md border px-3 py-2 text-sm" />
            <button onClick={() => void askAnalyst()} className="mt-3 inline-flex h-10 items-center gap-2 rounded-md bg-clinical px-4 text-sm font-medium text-white"><Send className="size-4" />Ask analyst</button>
            <div className="mt-4 rounded-md border bg-slate-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Bot className="size-4 text-clinical" />Analyst response</div>
              <p className="text-sm leading-6 text-slate-700">{answer}</p>
              <ul className="mt-3 space-y-1 text-sm text-slate-600">{evidence.map((item) => <li key={item}>- {item}</li>)}</ul>
            </div>
          </Panel>
        </section>

        <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <Panel title="Facility Performance">
            <Table columns={["Facility", "Occ", "Admissions", "Revenue", "Denied", "Lag"]} rows={facilityRows.map((row) => [row.site.name, pct(row.occupancy), row.admissions, compactMoney(row.revenue), row.denied, `${row.lag.toFixed(1)}d`])} />
          </Panel>
          <Panel title="Claims Worklist">
            <div className="table-scroll"><table className="w-full text-sm"><thead><tr className="border-b text-left text-xs uppercase text-slate-500"><th className="py-2 pr-3">Claim</th><th className="py-2 pr-3">Patient</th><th className="py-2 pr-3">Payer</th><th className="py-2 pr-3">Status</th><th className="py-2 pr-3">Amount</th><th className="py-2 pr-3">AR</th><th className="py-2 pr-3">Reason</th></tr></thead><tbody>{scopedClaims.map((claim) => <tr key={claim.id} className="border-b"><td className="py-3 pr-3 font-medium">{claim.id}</td><td className="py-3 pr-3">{hipaaSafe ? claim.patientId : claim.patient}</td><td className="py-3 pr-3">{claim.payer}</td><td className="py-3 pr-3"><span className={`rounded-md border px-2 py-1 text-xs font-medium ${badgeClass(claim.status)}`}>{claim.status}</span></td><td className="py-3 pr-3">{money(claim.amount)}</td><td className="py-3 pr-3">{claim.daysInAr}d</td><td className="py-3 pr-3 text-slate-600">{claim.reason}</td></tr>)}</tbody></table></div>
          </Panel>
        </section>

        <Panel title="Patient Census">
          <div className="table-scroll"><table className="w-full text-sm"><thead><tr className="border-b text-left text-xs uppercase text-slate-500"><th className="py-2 pr-3">Patient</th><th className="py-2 pr-3">Facility</th><th className="py-2 pr-3">Program</th><th className="py-2 pr-3">Payer</th><th className="py-2 pr-3">Status</th><th className="py-2 pr-3">Auth days</th><th className="py-2 pr-3">Risk</th></tr></thead><tbody>{scopedPatients.map((patient) => <tr key={patient.id} className="border-b"><td className="py-3 pr-3 font-medium">{hipaaSafe ? patient.id : patient.name}</td><td className="py-3 pr-3">{facilities.find((site) => site.id === patient.facilityId)?.name}</td><td className="py-3 pr-3">{patient.program}</td><td className="py-3 pr-3">{patient.payer}</td><td className="py-3 pr-3">{patient.status}</td><td className="py-3 pr-3">{patient.authDays}</td><td className="py-3 pr-3"><span className={`rounded-md border px-2 py-1 text-xs font-medium ${badgeClass(patient.risk)}`}>{patient.risk}</span></td></tr>)}</tbody></table></div>
        </Panel>
      </div>
    </main>
  );
}

function Select({ label, value, options, display, onChange }: { label: string; value: string; options: string[]; display: (value: string) => string; onChange: (value: string) => void }) {
  return <label className="grid gap-1 text-xs font-medium text-slate-600"><span>{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="h-10 rounded-md border bg-white px-3 text-sm text-ink">{options.map((option) => <option key={option} value={option}>{display(option)}</option>)}</select></label>;
}

function Kpi({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: string; detail: string }) {
  return <div className="rounded-lg border bg-white p-5 shadow-panel"><div className="mb-4 flex items-center justify-between text-sm text-slate-600"><span>{label}</span><span className="flex size-9 items-center justify-center rounded-md bg-slate-100 text-clinical">{icon}</span></div><div className="text-2xl font-semibold tracking-normal">{value}</div><div className="mt-2 text-xs font-medium text-slate-500">{detail}</div></div>;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-lg border bg-white p-5 shadow-panel"><h2 className="mb-4 text-base font-semibold tracking-normal">{title}</h2>{children}</section>;
}

function Bar({ label, value, width, color }: { label: string; value: string; width: number; color: string }) {
  return <div className="grid gap-2"><div className="flex items-center justify-between text-sm"><span className="font-medium">{label}</span><span className="text-slate-600">{value}</span></div><div className="h-3 rounded-full bg-slate-100"><div className={`h-3 rounded-full ${color}`} style={{ width: `${Math.min(100, width)}%` }} /></div></div>;
}

function Table({ columns, rows }: { columns: string[]; rows: (string | number)[][] }) {
  return <div className="table-scroll"><table className="w-full text-sm"><thead><tr className="border-b text-left text-xs uppercase text-slate-500">{columns.map((column) => <th key={column} className="py-2 pr-3">{column}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.join("-")} className="border-b">{row.map((cell, index) => <td key={`${cell}-${index}`} className="py-3 pr-3">{cell}</td>)}</tr>)}</tbody></table></div>;
}
