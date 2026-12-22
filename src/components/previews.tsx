// Coded interface previews. Layout only: no live prices, no invented figures.
import type { Preview } from "@/content/pages";
import { Check, Circle, Lock, Search } from "lucide-react";
import { Ticker } from "./bits";

const Dash = () => <span className="text-slate">—</span>;

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="ui">
      <div className="ui-bar"><span className="ui-dots" aria-hidden><i /><i /><i /></span><span className="mono text-[11px] text-slate">{title}</span></div>
      <div className="p-5 md:p-6">{children}</div>
      <figcaption className="ui-cap">Sample interface · illustrative layout · no live data</figcaption>
    </figure>
  );
}

const Row = ({ a, b }: { a: React.ReactNode; b: React.ReactNode }) => (
  <div className="flex items-center justify-between border-t border-[#EEF2F6] py-2.5 text-[14px]"><span className="text-[#4A5A6C]">{a}</span><span className="font-medium">{b}</span></div>
);

function SampleLine() {
  return (
    <svg viewBox="0 0 300 90" className="h-[90px] w-full" role="img" aria-label="Illustrative chart shape, not market data">
      <defs><linearGradient id="sl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1E6BFF" stopOpacity=".25" /><stop offset="1" stopColor="#1E6BFF" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 70 C40 60 60 72 90 52 S150 40 180 46 S240 20 300 26 L300 90 L0 90Z" fill="url(#sl)" />
      <path d="M0 70 C40 60 60 72 90 52 S150 40 180 46 S240 20 300 26" fill="none" stroke="#1E6BFF" strokeWidth="2" />
    </svg>
  );
}

const Steps = ({ items, done = 0 }: { items: string[]; done?: number }) => (
  <ol className="space-y-2.5">
    {items.map((s, i) => (
      <li key={s} className="flex items-center gap-3 text-[14px]">
        {i < done ? <Check size={16} className="text-teal" aria-hidden /> : <Circle size={16} className="text-[#B8C4D2]" aria-hidden />}
        <span className={i < done ? "" : "text-[#4A5A6C]"}>{s}</span>
      </li>
    ))}
  </ol>
);

export function InterfacePreview({ kind }: { kind: Preview }) {
  switch (kind) {
    case "order":
      return (
        <Frame title="dashboard / order ticket">
          <div className="flex items-center justify-between"><Ticker base="AAPL" className="text-[22px]" /><span className="pill">Buy</span></div>
          <p className="mt-1 text-[13px] text-slate">Apple · example company</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[13px]">
            <div className="ui-field"><span>Amount</span><b>—</b></div><div className="ui-field"><span>Order type</span><b>To be confirmed</b></div>
          </div>
          <Row a="Estimated price" b={<Dash />} /><Row a="Fees" b="Shown at review" /><Row a="Session" b="To be confirmed" />
          <div className="mt-4 rounded-full bg-[#1E6BFF] py-2.5 text-center text-[14px] font-semibold text-white">Review order</div>
        </Frame>
      );
    case "holdings":
      return (
        <Frame title="dashboard / portfolio">
          <div className="flex items-center justify-between"><b>My DStocks</b><span className="pill">Verified · Eligible</span></div>
          {["AAPL", "NVDA", "MSFT"].map((t) => <Row key={t} a={<Ticker base={t} />} b={<Dash />} />)}
          <Row a="Cash" b={<Dash />} />
          <p className="mt-3 flex items-center gap-2 text-[12px] text-slate"><Lock size={13} aria-hidden /> Your real holdings show only after login.</p>
        </Frame>
      );
    case "lifecycle":
      return (
        <Frame title="token lifecycle">
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            {["Subscribe", "Mint", "Hold", "Service", "Transfer*", "Redeem", "Burn"].map((s, i) => (
              <span key={s} className="flex items-center gap-2"><span className={`rounded-full px-3 py-1.5 ${i === 2 ? "bg-[#1E6BFF] text-white" : "bg-[#EEF3FB]"}`}>{s}</span>{i < 6 && <span className="text-slate" aria-hidden>→</span>}</span>
            ))}
          </div>
          <Row a="Issuer" b="To be confirmed" /><Row a="Custodian" b="To be confirmed" /><Row a="Network" b="RWA Chain, where applicable" /><Row a="Backing" b="1:1 where applicable" />
          <p className="mt-2 text-[12px] text-slate">*Eligible wallets only.</p>
        </Frame>
      );
    case "api":
      return (
        <Frame title="integration architecture">
          <div className="grid gap-2 text-center text-[13px]">
            <div className="rounded-xl border border-line bg-white p-3 font-semibold">Partner application</div>
            <div className="text-slate" aria-hidden>↓</div>
            <div className="rounded-xl bg-[#0B2A5B] p-3 font-semibold text-white">Stocks.RWA.win integration layer</div>
            <div className="text-slate" aria-hidden>↓</div>
            <div className="grid grid-cols-4 gap-2">{["Accounts", "Trading", "Data", "Settlement"].map((s) => <div key={s} className="rounded-lg bg-[#EEF3FB] p-2">{s}</div>)}</div>
            <p className="mt-1 text-[12px] text-slate">Authorised providers · access by request</p>
          </div>
        </Frame>
      );
    case "company":
      return (
        <Frame title="markets / company">
          <div className="flex items-center justify-between"><div><Ticker base="NVDA" className="text-[20px]" /><p className="text-[13px] text-slate">NVIDIA · example company</p></div><span className="pill">Delayed / real-time: TBC</span></div>
          <div className="mt-3 flex gap-1.5 overflow-hidden text-[12px]">{["Overview", "Chart", "Financials", "News", "Events", "Documents", "Availability"].map((t, i) => <span key={t} className={`rounded-full px-2.5 py-1 ${i === 1 ? "bg-navy text-white" : "bg-[#EEF3FB]"}`}>{t}</span>)}</div>
          <SampleLine />
          <p className="text-[11px] text-slate">Source: To be confirmed · Timestamp: — · Currency: USD</p>
        </Frame>
      );
    case "movers":
      return (
        <Frame title="markets / movers">
          <div className="flex gap-1.5 text-[12px]">{["Gainers", "Decliners", "Most active"].map((t, i) => <span key={t} className={`rounded-full px-2.5 py-1 ${i === 0 ? "bg-navy text-white" : "bg-[#EEF3FB]"}`}>{t}</span>)}</div>
          {["MSFT", "TSLA", "AMZN"].map((t) => <Row key={t} a={<Ticker base={t} />} b={<Dash />} />)}
          <div className="mt-3 rounded-lg bg-[#FFF6E5] p-2.5 text-[12px] text-[#7A5A12]">Data unavailable: licensed feed To be confirmed.</div>
        </Frame>
      );
    case "watchlist":
      return (
        <Frame title="markets / list">
          <div className="ui-field flex items-center gap-2"><Search size={14} aria-hidden /><span>Search by name or ticker</span></div>
          {["AAPL", "GOOGL", "AMZN", "MSFT"].map((t) => <Row key={t} a={<Ticker base={t} />} b={<Dash />} />)}
        </Frame>
      );
    case "calendar":
      return (
        <Frame title="markets / calendar">
          {[["Earnings", "Example company"], ["Dividend (ex-date)", "Example company"], ["Market holiday", "Exchange"]].map(([a, b]) => <Row key={a} a={a} b={<span className="text-[13px] text-slate">{b} · date —</span>} />)}
          <p className="mt-2 text-[12px] text-slate">Each event links to its source announcement.</p>
        </Frame>
      );
    case "flow":
      return (
        <Frame title="flow">
          <Steps items={["Submitted", "Under review", "Next step confirmed", "Completed"]} done={1} />
        </Frame>
      );
    case "settlement":
      return (
        <Frame title="settlement / reconciliation">
          <div className="grid grid-cols-5 gap-1 text-center text-[11px]">{["Fund", "Convert", "Pay/Settle", "Confirm", "Reconcile"].map((s, i) => <span key={s} className={`rounded-md py-2 ${i < 2 ? "bg-[#1E6BFF] text-white" : "bg-[#EEF3FB]"}`}>{s}</span>)}</div>
          <Row a="Network" b="To be confirmed" /><Row a="Matched records" b={<Dash />} /><Row a="Unmatched" b={<Dash />} />
        </Frame>
      );
    case "wallet":
      return (
        <Frame title="crypto / asset">
          <div className="flex items-center justify-between"><b>Example asset</b><span className="pill">Status: TBC</span></div>
          <Row a="Trading" b="To be confirmed" /><Row a="Deposit (on-chain)" b="To be confirmed" /><Row a="Withdrawal (on-chain)" b="To be confirmed" /><Row a="Networks" b="To be confirmed" />
        </Frame>
      );
    case "status":
      return (
        <Frame title="status">
          {["Website", "Dashboard", "Integration layer", "Market data"].map((s) => <Row key={s} a={s} b={<span className="text-[13px] text-slate">To be confirmed</span>} />)}
        </Frame>
      );
    case "account":
      return (
        <Frame title="dashboard / onboarding">
          <Steps items={["Register", "Verify identity (KYC)", "Eligibility check", "Fund account", "Select products", "View holdings"]} done={2} />
        </Frame>
      );
    case "compare":
      return (
        <Frame title="compare">
          <div className="grid grid-cols-3 gap-2 text-center text-[12px]">{["Digital", "Tokenized", "ETF"].map((s) => <div key={s} className="rounded-lg bg-[#EEF3FB] p-3 font-semibold">{s}</div>)}</div>
          <Row a="Rights identical?" b="No" /><Row a="Voting (tokenized)" b="Not promised" />
        </Frame>
      );
    case "article":
    default:
      return (
        <Frame title="article format">
          <p className="mono text-[11px] text-slate">EDUCATION · NOT ADVICE</p>
          <p className="mt-2 text-[17px] font-semibold">Article title</p>
          <p className="mt-1 text-[13px] text-[#4A5A6C]">Summary · Author or editor · Published — · Updated —</p>
          <Row a="Sources" b="Listed" /><Row a="Related" b="Linked" />
        </Frame>
      );
  }
}
