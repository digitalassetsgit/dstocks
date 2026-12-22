// Shared types and helpers for second-level pages. "To be confirmed" marks anything the guide
// or DAC has not confirmed; no prices, returns or availability are invented.
import { DASHBOARD_LINK, LOGIN_LINK, REGISTER_LINK } from "./site";

export const TBC = "To be confirmed";
export type Link = { label: string; href: string };
export type Preview = "order" | "holdings" | "lifecycle" | "api" | "company" | "calendar" | "watchlist" | "flow" | "compare" | "status" | "account" | "article" | "movers" | "settlement" | "wallet";
export type Extra = "companies" | "etf-list" | "partner-form" | "contact-form" | "glossary" | "faq-search" | "status-board" | "legal" | "articles" | "crypto-assets" | "sectors" | "help-topics" | "fee-table";
export type Page = {
  path: string; title: string; eyebrow: string; sub: string;
  primary: Link; secondary?: Link;
  intro: string; audience: string[];
  caps: { t: string; d: string }[];
  steps: { t: string; d: string }[];
  preview: Preview;
  table?: { caption: string; head: string[]; rows: string[][] };
  useCases?: { t: string; d: string }[];
  cond: { scope: string; eligibility: string; fees: string; documents: string };
  faqs: { q: string; a: string }[];
  related: string[];
  extra?: Extra;
  note?: string;
};

export const ELIG = "Eligible, verified investors outside the United States. Not available to US persons. Permitted countries: To be confirmed.";
export const BIZ = "Businesses that complete KYB and are approved for the relevant service. Permitted jurisdictions: To be confirmed.";
const FEES = "To be confirmed. All applicable charges will be published on the Fees page before launch.";
const DOCS = "Product terms, risk disclosure and privacy notice. Final documents: To be confirmed.";
export const R: Record<string, Link> = {
  register: { label: "Get Started", href: REGISTER_LINK },
  login: { label: "Login", href: LOGIN_LINK },
  dash: { label: "Open Dashboard", href: DASHBOARD_LINK },
  demo: { label: "Request a Demo", href: "/institutions/partner?type=demo" },
  devaccess: { label: "Request Developer Access", href: "/institutions/partner?type=developer" },
  partner: { label: "Discuss Your Needs", href: "/institutions/partner" },
  avail: { label: "Check Availability", href: "/investors/accounts-eligibility" },
  products: { label: "Explore Products", href: "/dstocks/digital-stocks" },
  stocks: { label: "Explore Stocks", href: "/markets/stocks" },
  tokenize: { label: "Explore Tokenization", href: "/insights/tokenization-academy" },
  solutions: { label: "Explore Solutions", href: "/stablecoin/finance" },
  learn: { label: "Learning Center", href: "/insights/learning-center" },
  help: { label: "Help Center", href: "/support/help-center" },
  contact: { label: "Contact Us", href: "/support/contact" },
};

export const P = (p: Omit<Page, "cond"> & { cond?: Partial<Page["cond"]> }): Page => ({
  ...p,
  cond: { scope: TBC, eligibility: ELIG, fees: FEES, documents: DOCS, ...p.cond },
});
