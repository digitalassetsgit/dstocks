"use client";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

type Field = { name: string; label: string; type?: "text" | "email" | "url" | "select" | "textarea"; required?: boolean; options?: string[]; full?: boolean };

const PARTNER: Field[] = [
  { name: "company", label: "Company name", required: true },
  { name: "website", label: "Company website", type: "url", required: true },
  { name: "contact", label: "Contact name", required: true },
  { name: "email", label: "Business email", type: "email", required: true },
  { name: "country", label: "Country", required: true },
  { name: "type", label: "Collaboration type", type: "select", required: true, options: ["Stocks as a Service demo", "Crypto as a Service demo", "Developer access", "Issuer / tokenization project", "Embedded investing", "Treasury & settlement", "Other partnership"] },
  { name: "clients", label: "Target clients", required: true },
  { name: "requirements", label: "Asset or product requirements", required: true },
  { name: "scale", label: "Indicative scale", type: "select", options: ["Exploring", "Pilot", "Production"] },
  { name: "timeline", label: "Timeline", type: "select", options: ["Within 3 months", "3 to 6 months", "6 to 12 months", "Not decided"] },
  { name: "infra", label: "Existing infrastructure", full: true },
  { name: "notes", label: "Notes (optional). Ask for a meeting here.", type: "textarea", full: true },
];
const CONTACT: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "topic", label: "Topic", type: "select", required: true, options: ["General question", "Account", "Verification", "Funding", "Trading", "Transfers", "Press"] },
  { name: "message", label: "Message", type: "textarea", required: true, full: true },
];

function check(f: Field, v: string) {
  if (f.required && !v.trim()) return "Required";
  if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email";
  if (v && f.type === "url" && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(v)) return "Enter a valid website";
  return "";
}

export function EnquiryForm({ variant }: { variant: "partner" | "contact" }) {
  const fields = variant === "partner" ? PARTNER : CONTACT;
  const key = `ds-form-${variant}`;
  const [v, setV] = useState<Record<string, string>>({});
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  useEffect(() => {
    let init: Record<string, string> = {};
    try { init = JSON.parse(localStorage.getItem(key) || "{}"); } catch {}
    const t = new URLSearchParams(window.location.search).get("type");
    if (variant === "partner" && t) init.type = t === "developer" ? "Developer access" : t === "demo" ? "Stocks as a Service demo" : init.type;
    setV(init);
  }, [key, variant]);
  const set = (n: string, val: string) => { const nv = { ...v, [n]: val }; setV(nv); try { localStorage.setItem(key, JSON.stringify(nv)); } catch {} };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2: Record<string, string> = {};
    fields.forEach((f) => { const m = check(f, v[f.name] || ""); if (m) e2[f.name] = m; });
    setErr(e2);
    if (Object.keys(e2).length) { document.getElementById(`f-${Object.keys(e2)[0]}`)?.focus(); return; }
    setSent(true);
  };
  if (sent)
    return (
      <div role="status" className="card">
        <CheckCircle2 className="text-teal" size={32} aria-hidden />
        <h3 className="mt-4 text-[24px] font-semibold">Thanks, your details are complete.</h3>
        <p className="mt-2 text-[16px] text-[#4A5A6C]">Next step: our team reviews your enquiry and replies by email. Sensitive materials are collected later through a secure process.</p>
        <p className="mt-4 rounded-xl bg-[#FFF6E5] p-3 text-[14px] text-[#7A5A12]">Preview build: the submission endpoint is To be confirmed, so nothing has been sent yet. Your entries are kept in this browser.</p>
        <button type="button" className="btn bo l mt-6" onClick={() => setSent(false)}>Edit entries</button>
      </div>
    );
  return (
    <form noValidate onSubmit={submit} className="card grid grid-cols-1 gap-5 md:grid-cols-2" aria-label={variant === "partner" ? "Partner enquiry" : "Contact enquiry"}>
      {fields.map((f) => (
        <label key={f.name} className={`flex flex-col gap-1.5 text-[14px] font-medium ${f.full ? "md:col-span-2" : ""}`}>
          <span>{f.label}{f.required && <span className="text-[#C2410C]"> *</span>}</span>
          {f.type === "select" ? (
            <select id={`f-${f.name}`} className="inp" value={v[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err[f.name]}>
              <option value="">Select…</option>{f.options!.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea id={`f-${f.name}`} rows={4} className="inp" value={v[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err[f.name]} />
          ) : (
            <input id={`f-${f.name}`} type={f.type || "text"} className="inp" value={v[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!err[f.name]} />
          )}
          {err[f.name] && <span className="text-[13px] font-normal text-[#C2410C]">{err[f.name]}</span>}
        </label>
      ))}
      <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] font-normal text-slate">Please don&apos;t include passwords or sensitive project documents.</p>
        <button type="submit" className="btn bp">Submit enquiry</button>
      </div>
    </form>
  );
}

export function SearchList({ items, placeholder, cats }: { items: { t: string; d: string; c?: string }[]; placeholder: string; cats?: string[] }) {
  const [q, setQ] = useState("");
  const [c, setC] = useState("All");
  const list = items.filter((i) => (c === "All" || i.c === c) && (i.t + " " + i.d).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <input className="inp w-full" placeholder={placeholder} value={q} onChange={(e) => setQ(e.target.value)} aria-label={placeholder} />
      {cats && <div className="mt-4 flex flex-wrap gap-2">{["All", ...cats].map((x) => <button key={x} type="button" className="chip" aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div>}
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {list.map((i) => <div key={i.t} className="grid gap-1 py-4 md:grid-cols-[260px_1fr] md:gap-6"><dt className="font-semibold">{i.t}</dt><dd className="text-[15px] text-[#4A5A6C]">{i.d}</dd></div>)}
        {list.length === 0 && <p className="py-6 text-[15px] text-slate">No results. Try another word, or ask us through Contact Us.</p>}
      </dl>
    </div>
  );
}

export function Tabs({ tabs }: { tabs: { id: string; label: string; body: React.ReactNode }[] }) {
  const [a, setA] = useState(0);
  return (
    <div>
      <div role="tablist" className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((t, i) => <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={a === i} aria-controls={`panel-${t.id}`} className="chip flex-none" aria-pressed={a === i} onClick={() => setA(i)}>{t.label}</button>)}
      </div>
      {tabs.map((t, i) => <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={a !== i} className="mt-6">{t.body}</div>)}
    </div>
  );
}
