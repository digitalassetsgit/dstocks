// All copy, tile data and links for Stocks.RWA.win (DStocks).
// Every account action links to this single placeholder constant.
// The URLs come from .env.local through src/lib/env.ts.
import { DASHBOARD_URL, LOGIN_URL, REGISTER_URL } from "@/lib/env";
export const DASHBOARD_LINK = DASHBOARD_URL;
export const LOGIN_LINK = LOGIN_URL;
export const REGISTER_LINK = REGISTER_URL;
export const TO_CONFIRM_URL = "#"; // [TO CONFIRM URLs] for ecosystem and legal links

export const nav = {
  wordmark: ["STOCKS", "RWA", "win"],
  links: [
    { label: "DStocks", href: "#explore" },
    { label: "How It Works", href: "#how" },
    { label: "Investors", href: "#get-started" },
    { label: "Issuers", href: "#issuers" },
    { label: "FAQs", href: "#faqs" },
  ],
  login: "Login",
  cta: "Get Started",
};

export const hero = {
  eyebrow: "DSTOCKS BY STOCKS.RWA.WIN",
  headlineA: "Connect Stocks",
  headlineB: "with",
  headlineEm: "Digital Markets.",
  sub: "Tokenized stocks and ETFs, each backed 1:1 by the underlying share where applicable. For eligible investors outside the US.",
  primary: { label: "Explore DStocks", href: "#explore" },
  ghost: { label: "How DStocks work", href: "#how" },
  micro: "Not available to US persons. Subject to verification and eligibility.",
  tile: { base: "AAPL", name: "Apple", backed: "1:1 backed", logo: "/logos/apple.svg" },
  ribbonCaption: "Example companies available as DStocks. Logos identify the companies only; they are not partners.",
};

export type Logo = { src?: string; glyph?: string; glyphColor?: string; index?: boolean };
export type Tile = {
  name: string;
  base: string; // ticker without .d
  underlying: string;
  description: string;
  kind: "Stocks" | "ETFs";
  status: "Available" | "Coming Soon" | "Partner-Enabled"; // [TO CONFIRM per tile]
  logo: Logo;
};

const SPX = "[TO CONFIRM underlying fund]";
const NDX = "[TO CONFIRM underlying fund]";

export const ribbon: { name: string; logo: Logo }[] = [
  { name: "Apple", logo: { src: "/logos/apple.svg" } },
  { name: "Microsoft", logo: { src: "/logos/microsoft.svg" } },
  { name: "NVIDIA", logo: { src: "/logos/nvidia.svg" } },
  { name: "Tesla", logo: { src: "/logos/tesla.svg" } },
  { name: "Alphabet", logo: { glyph: "G" } },
  { name: "Amazon", logo: { src: "/logos/amazon.svg" } },
];

export const tiles: Tile[] = [
  { name: "Apple", base: "AAPL", underlying: "AAPL", description: "Consumer technology and devices.", kind: "Stocks", status: "Available", logo: { src: "/logos/apple.svg" } },
  { name: "Microsoft", base: "MSFT", underlying: "MSFT", description: "Software, cloud and productivity.", kind: "Stocks", status: "Available", logo: { src: "/logos/microsoft.svg" } },
  { name: "NVIDIA", base: "NVDA", underlying: "NVDA", description: "Accelerated computing and AI chips.", kind: "Stocks", status: "Available", logo: { src: "/logos/nvidia.svg" } },
  { name: "Tesla", base: "TSLA", underlying: "TSLA", description: "Electric vehicles and energy.", kind: "Stocks", status: "Available", logo: { src: "/logos/tesla.svg" } },
  { name: "Alphabet", base: "GOOGL", underlying: "GOOGL", description: "Search, cloud and platforms.", kind: "Stocks", status: "Available", logo: { glyph: "G", glyphColor: "#4285F4" } },
  { name: "Amazon", base: "AMZN", underlying: "AMZN", description: "Commerce and cloud services.", kind: "Stocks", status: "Available", logo: { src: "/logos/amazon.svg" } },
  { name: "S&P 500 tracker", base: SPX, underlying: SPX, description: "Exposure to a fund tracking the S&P 500.", kind: "ETFs", status: "Available", logo: { index: true } },
  { name: "Nasdaq-100 tracker", base: NDX, underlying: NDX, description: "Exposure to a fund tracking the Nasdaq-100.", kind: "ETFs", status: "Available", logo: { index: true } },
];

export const explore = {
  eyebrowNum: "01",
  eyebrow: "EXPLORE DSTOCKS",
  headline: "The names you know. As DStocks.",
  copy: "Each DStock tracks one stock or ETF, backed 1:1 where applicable.",
  featuredTag: "Featured", // [TO CONFIRM featured set]
  featured: [0, 2, 6], // tile indexes: AAPL.d, NVDA.d, S&P 500 tracker
  chips: ["All", "Stocks", "ETFs"] as const,
  backedLabel: "1:1 backed",
  note: "Availability depends on product, country and investor eligibility. Logos identify the underlying companies only; they are not partners.",
  button: "View all DStocks",
};

export const how = {
  eyebrowNum: "02",
  eyebrow: "HOW DSTOCKS WORK",
  headline: "One share. One DStock.",
  bridgeLeft: "THE SHARE",
  bridgeRight: "THE DSTOCK",
  bridgeAlt: "Illustration of a share on the left joined by a single 1:1 line to its DStock token on the right.",
  steps: [
    { node: "01", title: "The share", body: "A real share is acquired and held with a regulated custodian." },
    { node: "1:1", title: "The backing", body: "Each DStock is backed 1:1 by that share, where applicable." },
    { node: ".d", title: "The DStock", body: "Issued as a digital token recorded on RWA Chain, where applicable." },
    { node: "04", title: "Your access", body: "Verified, eligible investors hold DStocks under each product's terms." },
  ],
  line: "Brokerage, custody and other regulated services are provided by applicable regulated partners.",
};

export const terms = {
  eyebrowNum: "03",
  eyebrow: "CLEAR TERMS",
  headline: "Know exactly what you hold.",
  getTitle: "What you get",
  get: [
    "Price exposure to the underlying stock or ETF",
    "1:1 backing by the underlying asset, where applicable",
    "Dividend treatment as defined in product terms [TO CONFIRM]",
    "A digital record on RWA Chain, where applicable",
  ],
  dontTitle: "What you don't get",
  dont: [
    "Voting rights are not promised",
    "Direct registered ownership of the share",
    "Access for US persons",
    "Investment advice or guaranteed returns",
  ],
};

export const compare = {
  eyebrowNum: "04",
  eyebrow: "A DIFFERENT FORMAT",
  headline: "Same stocks. A digital format.",
  head: ["Topic", "DStocks", "Traditional brokerage"],
  rows: [
    ["Format", "Digital token, 1:1 backed where applicable", "Share held in a brokerage account"],
    ["Record", "On RWA Chain, where applicable", "Broker and custodian records"],
    ["Access", "Eligible investors outside the US, after verification", "Depends on broker and country"],
    ["Settlement", "Per product terms, including programmable settlement where supported", "Market standard settlement cycles"],
    ["Rights", "Economic exposure; voting not promised", "Shareholder rights per broker terms"],
  ],
  caption: "Comparison is general and illustrative. Terms vary by product and jurisdiction.",
};

export const getStarted = {
  eyebrowNum: "05",
  eyebrow: "GET STARTED",
  investors: {
    label: "FOR INVESTORS",
    headline: "Start with DStocks.",
    steps: ["Register", "Verify (KYC)", "Eligibility check", "Access DStocks"],
    button: "Get Started",
    phoneTitle: "My DStocks",
    phoneRows: [
      { base: "AAPL", name: "Apple", logo: { src: "/logos/apple.svg" } as Logo },
      { base: "NVDA", name: "NVIDIA", logo: { src: "/logos/nvidia.svg" } as Logo },
      { base: "MSFT", name: "Microsoft", logo: { src: "/logos/microsoft.svg" } as Logo },
      { base: "AMZN", name: "Amazon", logo: { src: "/logos/amazon.svg" } as Logo },
    ],
    phoneFoot: "Verified · Eligible",
  },
  issuers: {
    label: "FOR ISSUERS",
    headline: "Tokenize your company's shares.",
    steps: ["Apply", "KYB", "Institution approval", "Product approval"],
    note: "Completing KYB does not authorise tokenization. Every institution and product is reviewed and approved first.",
    button: "Tokenize Your Shares",
    imageAlt: "Abstract glass panels representing company shares prepared for tokenization.",
  },
};

export const eligibility =
  "Available globally to eligible investors outside the United States. US persons cannot buy DStocks. Additional restrictions may apply."; // [TO CONFIRM list of country restrictions]

export const faqs = {
  eyebrowNum: "06",
  eyebrow: "FAQS",
  headline: "Questions, answered.",
  items: [
    { q: "What is a DStock?", a: "A tokenized stock or ETF on Stocks.RWA.win, backed 1:1 by the underlying asset where applicable." },
    { q: "Is a DStock the same as owning the share?", a: "No. It is a digital token backed 1:1 where applicable; rights follow product terms." },
    { q: "Who can buy DStocks?", a: "Eligible, verified investors outside the US." },
    { q: "Do DStocks pay dividends or carry voting rights?", a: "Dividend treatment per product terms [TO CONFIRM]; voting is not promised." },
    { q: "Is Stocks.RWA.win a broker or exchange?", a: "No. Regulated services are provided by applicable regulated partners." },
    { q: "What risks apply?", a: "Market, liquidity, counterparty, custody, technology, regulatory and FX risk." },
  ],
};

export const cta = {
  headline: "Bring your portfolio to digital markets.",
  copy: "Explore DStocks on Stocks.RWA.win, part of the RWA.win ecosystem.",
  primary: "Get Started",
  ghost: "Connect Your Institution",
  line: "Subject to verification, eligibility and approval. Not available to US persons.",
};

export const footer = {
  line: "Tokenized stocks within the RWA.win ecosystem by Digital Assets Capital.",
  columns: [
    { title: "PRODUCT", links: nav.links },
    { title: "ACCOUNT", links: [{ label: "Login", href: LOGIN_LINK }, { label: "Get Started", href: REGISTER_LINK }] },
    { title: "ECOSYSTEM", links: ["RWA.win", "RWA Chain", "RWAUSD.Ai", "DiPay.Ai", "Gold.RWA.win"].map((label) => ({ label, href: TO_CONFIRM_URL })) }, // [TO CONFIRM URLs]
    { title: "LEGAL", links: ["Privacy", "Terms", "Risk Disclosure"].map((label) => ({ label, href: TO_CONFIRM_URL })) }, // [TO CONFIRM URLs]
  ],
  disclaimer: "Stocks.RWA.win is a technology platform. Brokerage, custody and other regulated services are provided by applicable regulated partners. DStocks are not available to US persons. Nothing on this site is an offer or investment advice.",
  disclaimerFlag: "[TO CONFIRM with legal]",
};

export const meta = {
  title: "DStocks | Stocks.RWA.win",
  description: "DStocks are tokenized stocks and ETFs, each backed 1:1 by the underlying share where applicable. For eligible investors outside the United States.",
};
