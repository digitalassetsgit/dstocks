import type { Extra } from "@/content/pages";
import { pages } from "@/content/pages";
import { faqs as homeFaqs, tiles } from "@/content/site";
import { LogoMark, Ticker } from "./bits";
import { EnquiryForm, SearchList } from "./forms";

export const companySlug = (base: string) => base.toLowerCase();
export const companies = tiles.filter((t) => t.kind === "Stocks");

const TBC = "To be confirmed";
const GLOSSARY = [
  { t: "Share", d: "A unit of ownership in a company, held through a broker and custodian.", c: "Investing" },
  { t: "ETF", d: "Exchange-traded fund: a fund holding a basket of assets that trades like a share.", c: "Investing" },
  { t: "Fractional share", d: "A portion of one share, offered where eligible.", c: "Investing" },
  { t: "Market order", d: "An order to buy or sell at the next available price.", c: "Investing" },
  { t: "Limit order", d: "An order to buy or sell only at a set price or better.", c: "Investing" },
  { t: "Trading session", d: "The hours when a market accepts orders, such as regular or extended hours.", c: "Investing" },
  { t: "Corporate action", d: "An event such as a dividend, split or merger that affects holders.", c: "Investing" },
  { t: "Tokenized stock", d: "A digital token linked to an underlying share under a product's terms. Not always direct ownership.", c: "Tokens" },
  { t: ".d ticker", d: "The DStocks ticker suffix, for example AAPL.d.", c: "Tokens" },
  { t: "1:1 backing", d: "Each token is matched by one underlying share held by a custodian, where applicable.", c: "Tokens" },
  { t: "Minting", d: "Creating new tokens against assets held.", c: "Tokens" },
  { t: "Burning", d: "Retiring tokens, for example on redemption.", c: "Tokens" },
  { t: "Custodian", d: "A regulated party that holds assets on behalf of others.", c: "Tokens" },
  { t: "Stablecoin", d: "A digital token designed to hold a stable value against a reference currency.", c: "Stablecoin" },
  { t: "Settlement", d: "The final transfer of assets or money that completes a transaction.", c: "Stablecoin" },
  { t: "Reconciliation", d: "Matching transactions against records to confirm they agree.", c: "Stablecoin" },
  { t: "KYC", d: "Know Your Customer: identity verification for individuals.", c: "Accounts" },
  { t: "KYB", d: "Know Your Business: verification for companies and their key people.", c: "Accounts" },
  { t: "US person", d: "A person or entity treated as US for legal purposes. Not eligible for DStocks.", c: "Accounts" },
];
const HELP = [
  { t: "Account", items: ["Log in or reset your password", "Update your profile", "Secure your account"] },
  { t: "Verification", items: ["Which documents are accepted (To be confirmed)", "Check verification status", "Why verification was declined"] },
  { t: "Funding", items: ["Deposit from an account in your name", "Why a deposit was returned", "Withdraw funds"] },
  { t: "Trading", items: ["Place and review an order", "Order statuses explained", "Sessions and order types (To be confirmed)"] },
  { t: "Transfers", items: ["Send tokens to an eligible wallet", "Supported networks (To be confirmed)", "Track an on-chain transfer"] },
];

function Card({ children }: { children: React.ReactNode }) { return <div className="rounded-[20px] border border-line bg-white p-6">{children}</div>; }

export function ExtraBlock({ kind }: { kind: Extra }) {
  switch (kind) {
    case "companies":
      return (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((c) => (
            <li key={c.base}><a href={`/markets/stocks/${companySlug(c.base)}`} className="tile !min-h-0 gap-3">
              <span className="flex items-center gap-3"><span className="lg !h-12 !w-12 !rounded-xl"><LogoMark logo={c.logo} name={c.name} size={26} /></span><span><Ticker base={c.base} className="text-[18px]" /><span className="block text-[14px] text-slate">{c.name}</span></span></span>
              <span className="text-[14px] text-[#4A5A6C]">{c.description}</span>
              <span className="text-[13px] text-slate">Price: — · Availability: To be confirmed</span>
            </a></li>
          ))}
          <li className="text-[13px] text-slate sm:col-span-2 lg:col-span-3">Example companies. Logos identify the companies only; they are not partners.</li>
        </ul>
      );
    case "etf-list":
      return <div className="grid gap-4 md:grid-cols-2">{tiles.filter((t) => t.kind === "ETFs").map((t) => <Card key={t.name}><b className="text-[18px]">{t.name}</b><p className="mt-1 text-[14px] text-[#4A5A6C]">{t.description}</p><p className="mt-3 text-[13px] text-slate">Underlying fund: {TBC} · Expense ratio: {TBC} · Availability: {TBC}</p></Card>)}</div>;
    case "sectors":
      return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[["Technology", "AAPL, MSFT, NVDA"], ["Communication services", "GOOGL"], ["Consumer discretionary", "AMZN, TSLA"], ["Theme: AI and computing", "NVDA, MSFT, GOOGL"], ["Theme: Electric mobility", "TSLA"], ["Theme: Cloud", "AMZN, MSFT, GOOGL"]].map(([s, e]) => <Card key={s}><b>{s}</b><p className="mt-2 text-[14px] text-[#4A5A6C]">Example companies: {e.split(", ").map((x) => x + ".d").join(", ")}</p></Card>)}</div>;
    case "crypto-assets":
      return <div className="grid gap-4 md:grid-cols-2">{[["Bitcoin (BTC)", "A decentralised digital currency and store of value."], ["Ether (ETH)", "The native asset of the Ethereum network, used to pay for transactions and smart contracts."]].map(([n, d]) => <Card key={n}><b className="text-[18px]">{n}</b><p className="mt-1 text-[14px] text-[#4A5A6C]">{d}</p><dl className="mt-4 grid grid-cols-2 gap-2 text-[13px]">{["Trading", "Deposit", "Withdrawal", "Networks", "Limits", "Fees", "Processing time"].map((k) => <div key={k}><dt className="text-slate">{k}</dt><dd>{TBC}</dd></div>)}</dl><a href="/insights/learning-center" className="mt-4 inline-block text-[14px] font-semibold text-blue">Learning material →</a></Card>)}<p className="text-[13px] text-slate md:col-span-2">Examples only. Supported assets are To be confirmed.</p></div>;
    case "partner-form":
      return <div id="enquiry"><EnquiryForm variant="partner" /></div>;
    case "contact-form":
      return <div id="enquiry"><EnquiryForm variant="contact" /></div>;
    case "glossary":
      return <SearchList items={GLOSSARY} placeholder="Search terms" cats={["Investing", "Tokens", "Stablecoin", "Accounts"]} />;
    case "faq-search": {
      const all = [
        ...homeFaqs.items.map((f) => ({ t: f.q, d: f.a, c: "Products" })),
        ...pages.flatMap((p) => p.faqs.map((f) => ({ t: f.q, d: f.a, c: p.path.startsWith("/investors") || p.path.startsWith("/support") ? "Accounts" : p.path.startsWith("/stablecoin") ? "Funding" : p.path.includes("token") || p.path.startsWith("/crypto") ? "Tokens" : p.path.startsWith("/institutions") || p.path.startsWith("/developers") ? "Business" : "Products" }))),
      ];
      const uniq = all.filter((x, i) => all.findIndex((y) => y.t === x.t) === i);
      return <SearchList items={uniq} placeholder="Search FAQs" cats={["Products", "Accounts", "Funding", "Tokens", "Business"]} />;
    }
    case "help-topics":
      return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{HELP.map((h) => <Card key={h.t}><b className="text-[18px]">{h.t}</b><ul className="mt-3 space-y-2 text-[14px] text-[#4A5A6C]">{h.items.map((i) => <li key={i}>• {i}</li>)}</ul></Card>)}<Card><b className="text-[18px]">Still stuck?</b><p className="mt-3 text-[14px] text-[#4A5A6C]">Send us a message and we&apos;ll route it to the right team.</p><a href="/support/contact" className="mt-4 inline-block font-semibold text-blue">Contact Us →</a></Card></div>;
    case "legal":
      return <div className="grid gap-4 sm:grid-cols-2">{[["terms", "Terms of Use"], ["privacy", "Privacy Notice"], ["risk", "Risk Disclosure"], ["fees", "Fee Schedule"], ["products", "Product-specific Disclosures"], ["eligibility", "Eligibility and Restricted Persons"]].map(([id, n]) => <div id={id} key={id}><Card><b>{n}</b><p className="mt-2 text-[14px] text-slate">Status: To be confirmed with legal counsel.</p>{id === "fees" && <a className="mt-2 inline-block text-[14px] font-semibold text-blue" href="/investors/fees">Fees page →</a>}{id === "eligibility" && <p className="mt-2 text-[14px] text-[#4A5A6C]">DStocks are not available to US persons.</p>}</Card></div>)}</div>;
    case "fee-table":
      return <div className="overflow-x-auto"><table className="tbl"><thead><tr><th>Charge</th><th>Applies to</th><th>Amount</th></tr></thead><tbody>{[["Platform fee", "Accounts"], ["Trading fee or spread", "Stock, ETF and token orders"], ["Conversion fee", "Fiat and stablecoin conversion"], ["Transfer fee", "On-chain transfers"], ["Withdrawal fee", "Fiat withdrawals"], ["Other charges", "Per product terms"]].map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{TBC}</td></tr>)}</tbody></table></div>;
    case "status-board":
      return <div className="overflow-x-auto"><table className="tbl"><thead><tr><th>Component</th><th>Status</th><th>Last checked</th></tr></thead><tbody>{["Website", "Dashboard", "Login and registration", "Integration layer", "Market data", "Funding"].map((c) => <tr key={c}><td>{c}</td><td>{TBC}</td><td>—</td></tr>)}</tbody></table></div>;
    case "articles":
      return <div className="rounded-[20px] border border-dashed border-[#B8C4D2] bg-white p-6 text-[15px] text-[#4A5A6C]"><b className="text-navy">No articles published yet.</b> Each article will show a title, summary, author or editor, publication and update dates, sources, related articles and product links. First articles and editorial owner: To be confirmed.</div>;
  }
}
