import type { Tile } from "@/content/site";
import { DASHBOARD_LINK, REGISTER_LINK } from "@/content/site";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";
import { LogoMark, Ticker } from "./bits";
import { Crumbs, Cta } from "./service-page";
import { Tabs } from "./forms";
import { InterfacePreview } from "./previews";

const T = "To be confirmed";
const KV = ({ rows }: { rows: [string, string][] }) => <dl className="grid gap-x-8 sm:grid-cols-2">{rows.map(([k, v]) => <div key={k} className="flex justify-between border-t border-line py-3 text-[15px]"><dt className="text-slate">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>;
const Empty = ({ t }: { t: string }) => <div className="rounded-[20px] border border-dashed border-[#B8C4D2] bg-white p-6 text-[15px] text-[#4A5A6C]">{t}</div>;

export function CompanyPage({ c }: { c: Tile }) {
  const tabs = [
    { id: "overview", label: "Overview", body: <div className="space-y-6"><p className="lead !mt-0">{c.description} {c.name} is shown as an example company. Its logo identifies the company only; it is not a partner.</p><KV rows={[["DStocks ticker", `${c.base}.d`], ["Underlying ticker", c.underlying], ["Exchange", T], ["Sector", T], ["Currency", "USD"], ["Market cap", "—"]]} /></div> },
    { id: "chart", label: "Chart", body: <div className="max-w-[560px]"><InterfacePreview kind="company" /><p className="mt-3 text-[13px] text-slate">Historical prices and volume appear once a licensed data source is confirmed.</p></div> },
    { id: "financials", label: "Financials", body: <><KV rows={[["Revenue", "—"], ["Net income", "—"], ["EPS", "—"], ["Period", "—"]]} /><p className="mt-3 text-[13px] text-slate">Dated financial information from a licensed source: {T}.</p></> },
    { id: "news", label: "News", body: <Empty t="Sourced news will appear here with publisher and date. News source: To be confirmed." /> },
    { id: "events", label: "Events", body: <Empty t="Earnings, dividends and other corporate events, each linked to the source announcement. Events source: To be confirmed." /> },
    { id: "documents", label: "Documents", body: <Empty t="Links to issuer filings and annual reports. Document links: To be confirmed." /> },
    { id: "availability", label: "Availability", body: <KV rows={[["Digital Stocks", T], ["Tokenized Stocks", c.status === "Available" ? "Listed as available on the homepage (to be confirmed)" : T], ["Eligible investors", "Outside the US, after verification"], ["Network", "RWA Chain, where applicable"]]} /> },
  ];
  return (
    <>
      <Header />
      <main id="top">
        <section id="hero" className="mesh panel relative isolate overflow-hidden" aria-labelledby="co-h">
          <div className="w pb-14 pt-[120px] md:pb-20 md:pt-[150px]">
            <Crumbs light trail={[{ label: "Home", href: "/" }, { label: "Markets", href: "/markets" }, { label: "Stocks", href: "/markets/stocks" }, { label: `${c.base}.d` }]} />
            <div className="flex items-center gap-5"><span className="lg"><LogoMark logo={c.logo} name={c.name} /></span><div><h1 id="co-h" className="text-[40px] font-semibold tracking-[-0.03em] md:text-[56px]"><Ticker base={c.base} /></h1><p className="text-[18px] text-[#E6EEF8]">{c.name}</p></div></div>
            <div className="mt-6 flex flex-wrap gap-2 text-[12px]">{["Price: —", "Source: To be confirmed", "Timestamp: —", "Currency: USD", "Session: —", "Real-time or delayed: To be confirmed"].map((x) => <span key={x} className="rounded-full border border-white/30 px-3 py-1.5">{x}</span>)}</div>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row"><Cta l={{ label: "Get Started", href: REGISTER_LINK }} kind="p" /><Cta l={{ label: "Open Dashboard", href: DASHBOARD_LINK }} kind="o" /></div>
          </div>
        </section>
        <section className="py-16 md:py-24" aria-label="Company details"><div className="w"><Tabs tabs={tabs} /></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
