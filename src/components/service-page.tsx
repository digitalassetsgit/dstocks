import { ArrowRight, ArrowUpRight, Check, ChevronRight, Plus } from "lucide-react";
import type { Page } from "@/content/pages";
import { pageByPath } from "@/content/pages";
import { findItem, navGroups } from "@/content/nav";
import { eligibility } from "@/content/site";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";
import { StatusBadge } from "./status";
import { InterfacePreview } from "./previews";
import { ExtraBlock } from "./extras";

const ext = (h: string) => h.startsWith("http");
export function Cta({ l, kind }: { l: { label: string; href: string }; kind: "p" | "o" | "ol" }) {
  return <a href={l.href} className={`btn ${kind === "p" ? "bp" : kind === "o" ? "bo" : "bo l"}`}>{l.label}{ext(l.href) && <ArrowUpRight size={16} aria-hidden />}</a>;
}

export function Crumbs({ trail, light }: { trail: { label: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 text-[13px] ${light ? "text-[#CFE0F5]" : "text-slate"}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((t, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {t.href ? <a href={t.href} className="hover:underline">{t.label}</a> : <span aria-current="page" className={light ? "text-white" : "text-navy"}>{t.label}</span>}
            {i < trail.length - 1 && <ChevronRight size={13} aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Sec({ id, eyebrow, title, children, tint }: { id: string; eyebrow: string; title: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section aria-labelledby={id} className={`py-16 md:py-24 ${tint ? "bg-white" : ""}`}>
      <div className="w">
        <p className="eb"><span className="dot" aria-hidden />{eyebrow}</p>
        <h2 id={id} className="h3">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export function ServicePage({ p }: { p: Page }) {
  const found = findItem(p.path);
  const group = found?.group ?? navGroups[0];
  const status = found?.item.status ?? "To be confirmed";
  const isOverview = group.href === p.path;
  const trail = [{ label: "Home", href: "/" }, ...(isOverview ? [] : [{ label: group.label, href: group.href }]), { label: found?.item.label ?? p.title }];
  const related = p.related.map((h) => ({ h, pg: pageByPath[h], it: findItem(h)?.item })).filter((r) => r.pg);
  const condRows: [string, string][] = [["Scope", p.cond.scope], ["Eligibility", p.cond.eligibility], ["Fees", p.cond.fees], ["Documents", p.cond.documents]];
  return (
    <>
      <Header />
      <main id="top">
        <section id="hero" className="mesh panel relative isolate overflow-hidden" aria-labelledby="pg-h">
          <div className="w pb-14 pt-[120px] md:pb-20 md:pt-[150px]">
            <Crumbs trail={trail} light />
            <div className="flex flex-wrap items-center gap-3"><p className="mono text-[12px] tracking-[.14em] text-[#CFE0F5]">{p.eyebrow}</p><StatusBadge status={status} light /></div>
            <h1 id="pg-h" className="mt-4 max-w-[900px] text-[40px] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[64px]">{p.title}</h1>
            <p className="mt-6 max-w-[680px] text-[16px] leading-relaxed text-[#E6EEF8] md:text-[19px]">{p.sub}</p>
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row"><Cta l={p.primary} kind="p" />{p.secondary && <Cta l={p.secondary} kind="o" />}</div>
            <p className="mt-6 text-[13px] text-[#E6EEF8]">Not available to US persons. Subject to verification and eligibility.</p>
          </div>
        </section>

        <section aria-labelledby="who-h" className="py-16 md:py-24">
          <div className="w grid gap-10 md:grid-cols-[1.3fr_1fr]">
            <div><p className="eb"><span className="dot" aria-hidden />WHAT IT IS</p><h2 id="who-h" className="h3">What this offers</h2><p className="lead">{p.intro}</p>{p.note && <p className="mt-6 rounded-2xl border border-line bg-white p-4 text-[14px] text-[#4A5A6C]">{p.note}</p>}</div>
            <div className="card !p-7"><h3 className="mono text-[12px] tracking-[.14em] text-slate">WHO IT SERVES</h3><ul className="mt-4">{p.audience.map((a) => <li key={a} className="li"><span className="ic bg-[#E6F5F6]"><Check size={16} className="text-teal" aria-hidden /></span>{a}</li>)}</ul></div>
          </div>
        </section>

        {isOverview && (
          <Sec id="sec-h" eyebrow="IN THIS SECTION" title={`Explore ${group.label}`} tint>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.filter((i) => i.href !== p.path).map((i) => (
                <li key={i.href}><a href={i.href} className="tile !min-h-[170px]"><span className="flex items-start justify-between gap-3"><b className="text-[20px]">{i.label}</b><StatusBadge status={i.status} /></span><span className="mt-2 text-[15px] text-[#4A5A6C]">{i.desc}</span><span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-blue">Open <ArrowRight size={15} aria-hidden /></span></a></li>
              ))}
            </ul>
          </Sec>
        )}

        <Sec id="cap-h" eyebrow="CAPABILITIES" title="What's included" tint={!isOverview}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{p.caps.map((c, i) => <li key={c.t} className="rounded-[22px] border border-line bg-white p-6"><span className="mono text-[12px] text-blue">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-3 text-[19px] font-semibold">{c.t}</h3>{c.d && <p className="mt-2 text-[15px] leading-relaxed text-[#4A5A6C]">{c.d}</p>}</li>)}</ul>
        </Sec>

        <Sec id="how-h" eyebrow="HOW IT WORKS" title="Workflow">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_440px]">
            <ol className="relative space-y-0">
              {p.steps.map((s, i) => (
                <li key={s.t} className="flex gap-5 pb-7 last:pb-0">
                  <span className="flex flex-col items-center"><span className="mono flex h-10 w-10 flex-none items-center justify-center rounded-full border-[1.5px] border-[#2A4F86] bg-white text-[13px]">{String(i + 1).padStart(2, "0")}</span>{i < p.steps.length - 1 && <span className="mt-1 w-px flex-1 bg-[#C2CCD8]" aria-hidden />}</span>
                  <div className="pt-2"><h3 className="text-[18px] font-semibold">{s.t}</h3>{s.d && <p className="mt-1 text-[15px] text-[#4A5A6C]">{s.d}</p>}</div>
                </li>
              ))}
            </ol>
            <InterfacePreview kind={p.preview} />
          </div>
        </Sec>

        {p.extra && (
          <Sec id="ex-h" eyebrow={p.extra.includes("form") ? "ENQUIRY" : "DETAILS"} title={{ "partner-form": "Business enquiry", "contact-form": "Send a message", companies: "Example companies", "etf-list": "Example trackers", sectors: "Browse", "crypto-assets": "Example assets", glossary: "Terms", "faq-search": "All questions", "help-topics": "Topics", legal: "Documents", "fee-table": "Fee schedule", "status-board": "Components", articles: "Articles" }[p.extra]} tint>
            <ExtraBlock kind={p.extra} />
          </Sec>
        )}

        {(p.table || p.useCases) && (
          <Sec id="cmp-h" eyebrow={p.table ? "COMPARISON" : "USE CASES"} title={p.table ? "Side by side" : "Use cases"}>
            {p.useCases && <ul className="mb-10 grid gap-4 md:grid-cols-3">{p.useCases.map((u) => <li key={u.t} className="rounded-[22px] bg-[#EAF2FF] p-6"><h3 className="text-[18px] font-semibold">{u.t}</h3><p className="mt-2 text-[15px] text-[#4A5A6C]">{u.d}</p></li>)}</ul>}
            {p.table && <div className="overflow-x-auto"><table className="tbl"><thead><tr>{p.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{p.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table><p className="mt-4 text-[13px] text-slate">{p.table.caption}</p></div>}
          </Sec>
        )}

        <Sec id="cond-h" eyebrow="CONDITIONS" title="Scope, eligibility, fees and documents" tint>
          <dl className="grid gap-4 md:grid-cols-2">{condRows.map(([k, v]) => <div key={k} className="rounded-[22px] border border-line p-6"><dt className="mono text-[12px] tracking-[.14em] text-slate">{k.toUpperCase()}</dt><dd className="mt-2 text-[16px] leading-relaxed">{v}</dd></div>)}</dl>
          <p className="mt-6 text-[14px] text-[#4A5A6C]">{eligibility}</p>
        </Sec>

        {p.faqs.length > 0 && (
          <Sec id="faq-h" eyebrow="FAQS" title="Questions">
            <div className="max-w-[880px] border-b border-line">
              {p.faqs.map((f) => <details key={f.q} className="faq-d"><summary>{f.q}<Plus className="flex-none text-blue" strokeWidth={1.5} aria-hidden /></summary><p className="pb-6 text-[16px] leading-relaxed text-[#4A5A6C]">{f.a}</p></details>)}
            </div>
            <a href="/support/faqs" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-blue">All FAQs <ArrowRight size={15} aria-hidden /></a>
          </Sec>
        )}

        {related.length > 0 && (
          <Sec id="rel-h" eyebrow="RELATED" title="Keep exploring" tint>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map(({ h, pg, it }) => <li key={h}><a href={h} className="tile !min-h-[150px]"><span className="flex items-start justify-between gap-2"><b className="text-[17px]">{it?.label ?? pg.title}</b>{it && <StatusBadge status={it.status} />}</span><span className="mt-2 text-[14px] text-[#4A5A6C]">{it?.desc ?? pg.sub}</span></a></li>)}</ul>
          </Sec>
        )}

        <section className="mesh panel relative isolate text-white" aria-labelledby="fin-h">
          <div className="w py-16 md:py-24">
            <h2 id="fin-h" className="max-w-[800px] text-[36px] font-bold leading-[1.05] tracking-[-0.04em] md:text-[56px]">Next step</h2>
            <p className="mt-4 max-w-[640px] text-[16px] text-[#E6EEF8] md:text-[18px]">{p.sub}</p>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row"><Cta l={p.primary} kind="p" />{p.secondary && <Cta l={p.secondary} kind="o" />}</div>
            <p className="mt-6 text-[13px] text-[#E6EEF8]">Subject to verification, eligibility and approval. Not available to US persons.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
